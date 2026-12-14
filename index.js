
require('datejs');

module.exports = {
  ...(typeof combineUsers !== 'undefined' && { combineUsers })
};

// Step 1: Create a combineUsers function
function combineUsers(...args){

 // Step 2: Initialize the Return Object 
  const combinedObject = {
  users : [],
  };

// // Step 3: Loop through args
//     args.forEach(element => {
//       console.log(element)
      
//     });

// Step 3+ 4: Loop through and Merge Arrays 
args.forEach(element => {

combinedObject.users = [...combinedObject.users, ...element]

});

//Step 5: Get today's date and format it nicely

combinedObject.merge_date = Date.today().toString('M/d/yyyy');

return combinedObject


}

