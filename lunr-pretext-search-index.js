var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "worksheet-article-3",
  "level": "1",
  "url": "worksheet-article-3.html",
  "type": "Front Matter",
  "number": "",
  "title": "Front Matter",
  "body": "Guillermo Bernal   "
},
{
  "id": "sec-derivative-rules",
  "level": "1",
  "url": "sec-derivative-rules.html",
  "type": "Section",
  "number": "1",
  "title": "Derivative Rules Practice",
  "body": " Derivative Rules Practice   Apply the derivative rules we have developed in class. Show all steps and simplify your answers completely.    Practice Problems    Find the derivative of .    Applying the power rule to each term:       Find if .    Use the product rule: .    Let and . Then:       Find where .    By the chain rule:      "
},
{
  "id": "ex-power-rule",
  "level": "2",
  "url": "sec-derivative-rules.html#ex-power-rule",
  "type": "Worksheet Exercise",
  "number": "1.1.1",
  "title": "",
  "body": "  Find the derivative of .    Applying the power rule to each term:    "
},
{
  "id": "ex-product-rule",
  "level": "2",
  "url": "sec-derivative-rules.html#ex-product-rule",
  "type": "Worksheet Exercise",
  "number": "1.1.2",
  "title": "",
  "body": "  Find if .    Use the product rule: .    Let and . Then:    "
},
{
  "id": "ex-chain-rule",
  "level": "2",
  "url": "sec-derivative-rules.html#ex-chain-rule",
  "type": "Worksheet Exercise",
  "number": "1.1.3",
  "title": "",
  "body": "  Find where .    By the chain rule:    "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
