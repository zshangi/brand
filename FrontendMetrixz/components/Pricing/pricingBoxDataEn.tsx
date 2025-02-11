import { PricingBox } from "../../types/Pricing";

const pricingBox: PricingBox[] = [
{ id: 1,
  name: "Bronze",
  typePaln: "one Business",
  period: "3 Months",
  top:"10",
  left:"100",
  withConsultant : false,
  report: "1 comprehensive report",
  analysis: "+40 sales analysis",
  price: "1390$",
  color:"#a7a7fd",
  attributes: ["analysing one brands","recive 1 comprehensive report","+40 sales analysis","+20 marketing & adz analysis","1 consultancy sessions"]

},
{  id: 2,
   name: "Silver",
  typePaln: "one Business",
  period: "6 Months",
  withConsultant : false,
  report: "2 Report",
  analysis: "+40 sales analysis",
  price: "1880$",
  top:"50",
  left:"370",
  color:"#6464fb",
  attributes: ["analysing one brands","recive 2 comprehensive reports","+40 sales analysis","+20 marketing & adz analysis","1 consultancy sessions"]


},
{  id: 3,
  name: "Golden",
  typePaln: "one Business",
  period: "12 Months",
  withConsultant : false,
  report: "4 Report",
  analysis: "+40 sales analysis",
  price: "2880$",
  top:"10",
  left:"660",
  color:"#01017b",
  attributes: ["analysing one brands","recive 4 comprehensive reports","+40 sales analysis","+20 marketing & adz analysis","2 consultancy sessions"]


},
{ id: 4,
    name: "Bronze",
    typePaln: "one Business",
    period: "3 Months",
    withConsultant : true,
    report: "1 comprehensive report",
    analysis: "+40 sales analysis",
    price: "1550$",
    top:"10",
    left:"100",
    color:"#a7a7fd",
    attributes: ["analysing one brands","recive 1 comprehensive reports","+40 sales analysis","+20 marketing & adz analysis", "2 consultancy sessions"]
  
  },
  {  id: 5,
     name: "Silver",
    typePaln: "one Business",
    period: "6 Months",
    withConsultant : true,
    report: "2 Report",
    analysis: "+40 sales analysis",
    price: "1990$",
    top:"50",
    left:"370",
    color:"#6464fb",
    attributes: ["analysing one brands","recive 2 comprehensive reports","+40 sales analysis","+20 marketing & adz analysis", "2 consultancy sessions"]
  

  
  },
  {  id: 6,
    name: "Golden",
    typePaln: "one Business",
    period: "12 Months",
    withConsultant : true,
    report: "4 Report",
    analysis: "+40 sales analysis",
    price: "3280$",
    top:"10",
    left:"660",
    color:"#01017b",
    attributes: ["analysing one brands","recive 4 comprehensive reports","+40 sales analysis","+20 marketing & adz analysis", "4 consultancy sessions"]
  
  
  },
];
export default pricingBox;
