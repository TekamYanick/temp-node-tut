// Modules 
// Every file is a module by default
// Node code is splitted in modules butexecuted in one file 
// Everything dump in exports can be accessed in all our app
// Since Module only share the minimum

const names = require('./4-names');// To access the things we exported from name.
const sayHi = require('./5-utils');
const data = require('./6-alternative-flavor');
require('./7-mind-grenade');

console.log(names);
console.log(data);

sayHi(names.john);
sayHi(names.petter)


