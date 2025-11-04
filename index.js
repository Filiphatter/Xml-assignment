

export async function loadXML() {
fetch("gentext.xml") //fetch from xml
    .then(response => response.text()) //get text in response
    .then((data) => { //data stores text
        const parser = new DOMParser();
        const xmldoc = parser.parseFromString(data, "text/xml"); 
        //const test = document.getElementsByTagName("trans-unit")[8] //id 42014 (just for looking at the object)
        
        const x = xmldoc.getElementsByTagName("trans-unit"); //get trans-unit element
        const z = xmldoc.getElementsByTagName("target"); //get target from element
        for (let i = 0; i < x.length; i++) { //loop through element
            if (x[i].getAttribute("id") == 42014) { //check for id 42014
                //console.log(x[i]); //log element debugging
                //console.log(z[i]); //log target debugging

                //serialize to string so i dont get null object or undefined
                const serializer = new XMLSerializer(); 
                const targetXMLString = serializer.serializeToString(z[i]); //serialize targeted element to string

                //download file part
                const blob = new Blob([targetXMLString], { type: 'text/xml'}); //create blob(file) with content of string 
                const link = document.createElement('a'); 
                link.href = URL.createObjectURL(blob); 
                link.download = 'target_42014.xml'; //file name
                link.click(); 
           
            } else {
                console.log("no match"); //no match to reduce log outputs
            }
        }
    })
    .catch(error => console.error('Error fetching XML:', error)); //catch error if fetch fails
}

/*documentation 
https://developer.mozilla.org/en-US/docs/Web/XML/Guides/Parsing_and_serializing_XML row 4-9
https://www.w3schools.com/xml/dom_nodes_get.asp
https://www.geeksforgeeks.org/javascript/javascript-program-to-write-data-in-a-text-file/ how to download file 

*/