import React from "react";

const StringCheck = () => {

    const present = (str1, str2) => {
       
  return [...str1].every(char => str2.includes(char));
};

const clickss = () => {
 let address = document.getElementById("stringOne").value;
 let characterToFind = document.getElementById("stringTwo").value;
const result = present(characterToFind, address);
console.log(result); 
}



// if( document.getElementById("stringOne").value !== null){
// let address = document.getElementById("stringOne").value;
// let characterToFind = document.getElementById("stringTwo").value;
// let result = address.includes(characterToFind);

// console.log(result);
// }
    return(
        <div>
            <label htmlFor="stringOne"> String One : </label>
<input type="text" id="stringOne" />
<br />
<br />
<label htmlFor="stringTwo"> String Two : </label>
<input type="text" id="stringTwo" />
<br />
<br />
<button onClick={clickss}> check</button>

        </div>
    )
}

export default StringCheck;