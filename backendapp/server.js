var express = require('express');
var app = express();
var fs = require('fs');


app.get("/", function(req, res) {
  /* console.log("Hello Express"); */
  res.send("Express Basic App")
});

// app.get("/about", function(req, res) {
//   /* console.log("About Express"); */
//   res.send("Welcome to Express About Page")
// });

// app.get("/contact", function(req, res) {
//   res.send("Welcome to Express Contact Page")
// });


// app.get("/groups/:id", function(req, res) {
//     console.log(req);
//     console.log(req.url);
//     console.log(req.params);
//   res.send("Welcome to Express Groups Page for ID");
// });


app.get("/products/:id", function(req, res){
    var products = JSON.parse(fs.readFileSync("products.txt").toString());
    //console.log(products);
    //console.log(req);
    console.log(req.url);
    console.log(req.params);
    

    // var productDetails = products.filter((p) => {
    //     if(p.id==req.params.id){
    //         return true
    //     }

    var productDetails = products.find((p) => {
        if(p.id==req.params.id){
            return true
        }
        //console.log(p);
    })
    console.log(productDetails);

    //res.send(productDetails)

    res.send(`

        <html>
            <head></head>
            <body>
                <h1>${productDetails.title}</h1>
                <img src="${productDetails.image}"/>

            </body>
        </html>

    `)

})
  

app.listen(8080)


/* express ni import chesukoni application ni create chestham */

/* Difference between filter()  and forEach() */
/* filter() returns a new array with all elements that pass the test implemented by the provided function.
   forEach() executes a provided function once for each array element but does not return a new array. */


   /* expressjs anedhi oka framework adhi express ane function ni provide chesthe dhani dwara
   app ane object ni create chesukogaliginam.

   ==>kavalsina functions anitini expressjs eachindhii.
   ==>ExpressJs webapplication ni create cheyadaniki functions ni provide chesthundi. functions vachina request ni 
      receive chesukovadaniki and vachina response ni send cheyadaniki manaki kavlisina functions ni easthunayii.

   ==>ExpressJs is giving us all the methods and objects to receive the request and send the response.
    ==>ExpressJS is a web application framework for Node.js, designed for building web applications and APIs.
    ==>ExpressJS simplifies the process of handling HTTP requests, routing, and middleware management.
    ==>ExpressJS is built on top of Node.js and provides a robust set of features for web and mobile applications.
    ==>ExpressJS is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications.
   
   */