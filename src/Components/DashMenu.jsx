import React, { useState } from "react";
import './DashMenu.css'
import menuBar from './Images/menuBar.png'
import searchIcon from './Images/searchIcon.png'
import whiteBlock from './Images/whiteBlock.png'
import user from './Images/user.png'
import message from './Images/message.png'
import pieChart from './Images/pieChart.png'
import cart from './Images/cart.png'
import saved from './Images/saved.png'
import setting from './Images/setting.png'
import logout from './Images/logout.png'
import CIM01 from "./CIM01";
import BTDSCAN from "./BTDSCAN";
import STDCIF from "./STDCIF";
import B8053 from "./B8053";
import CIM02 from "./CIM02";
import CIM03 from "./CIM03";
// import dashBlack from './Images/dashBlack.png'
// import userBlack from './Images/userBlack.jpg'
// import messageBlack from './Images/messageBlack.png'
// import pieChartBlack from './Images/pieChartBlack.png'
// import cartBlack from './Images/cartBlack.jpg'
// import savedBlack from './Images/savedBlack.png'
// import settingBlack from './Images/settingBlack.png'
// import logoutBlack from './Images/logoutBlack.png'
// import menuBarBlack from './Images/menuBarBlack.png'




const DashMenu = () => {


  const json = {
    "A" : "BTDSCAN",
    "B" : "STDCIF",
    "C" : "B8053",
    "D" : "CIM01",
    "E" : "CIM02",
    "F" : "CIM03"
  }




  const [isVisible, setIsVisible] = useState(true);
  const [isVisibleWidgets, setIsVisibleWidgets] = useState(false);
  const [array, setArray] = useState([]);

  const toggleVisibilitywidgets = () => {
    setIsVisibleWidgets(!isVisibleWidgets);
    setIsVisible(false);
    const vari = document.getElementById("divDash");
    vari.style.color = "transparent"
  };

  const toggleVisibility = () => {
    setIsVisibleSmall(!isVisibleSmall)
    setIsVisible(!isVisible);
    const vari = document.getElementById("divDash");
    vari.style.left = "60px"
  };

  const [isVisibleSmall, setIsVisibleSmall] = useState(false);

  const toggleVisibilitySmall = () => {

    setIsVisibleSmall(!isVisibleSmall);
    setIsVisible(!isVisible);
    const vari = document.getElementById("divDash");
    vari.style.left = "60px"
  }

  const toggleVisibilityClose = () => {
    setIsVisibleWidgets(!isVisibleWidgets);
    setIsVisible(true);
    const vari = document.getElementById("divDash");
    vari.style.color = "black";
  }















  const [isVisible2, setIsVisible2] = useState(false);
  const toggleVisibility2 = () => {
    setIsVisible2(!isVisible2);
  };
  const toggleVisibility3 = () => {
    setIsVisible2(false);
  };

  const [isVisible3, setIsVisible3] = useState(false);
  const toggleVisibility4 = () => {
    setIsVisible3(!isVisible2);
  };
  const toggleVisibility5 = () => {
    setIsVisible3(false);
  };

  const [isVisible4, setIsVisible4] = useState(false);
  const toggleVisibility6 = () => {
    setIsVisible4(!isVisible2);
  };
  const toggleVisibility7 = () => {
    setIsVisible4(false);
  };

  const [isVisible5, setIsVisible5] = useState(false);
  const toggleVisibility8 = () => {
    setIsVisible5(!isVisible2);
  };
  const toggleVisibility9 = () => {
    setIsVisible5(false);
  };

  const [isVisible6, setIsVisible6] = useState(false);
  const toggleVisibility10 = () => {
    setIsVisible6(!isVisible2);
  };
  const toggleVisibility11 = () => {
    setIsVisible6(false);
  };

  const [isVisible7, setIsVisible7] = useState(false);
  const toggleVisibility12 = () => {
    setIsVisible7(!isVisible2);
  };
  const toggleVisibility13 = () => {
    setIsVisible7(false);
  };

  const [isVisible8, setIsVisible8] = useState(false);
  const toggleVisibility14 = () => {
    setIsVisible8(!isVisible2);
  };
  const toggleVisibility15 = () => {
    setIsVisible8(false);
  };

  const [isVisible9, setIsVisible9] = useState(false);
  const toggleVisibility16 = () => {
    setIsVisible9(!isVisible2);
  };
  const toggleVisibility17 = () => {
    setIsVisible9(false);
  };

  const [isVisible10, setIsVisible10] = useState(false);
  const toggleVisibility18 = () => {
    setIsVisible10(!isVisible2);
  };
  const toggleVisibility19 = () => {
    setIsVisible10(false);
  };


  const [isVisible92, setIsVisible92] = useState(false);
  const toggleVisibility20 = () => {
    setIsVisible92(!isVisible92);
  };
  const toggleVisibility21 = () => {
    setIsVisible92(false);
  };


  const [isVisible93, setIsVisible93] = useState(false);
  const toggleVisibility22 = () => {
    setIsVisible93(!isVisible93);
  };
  const toggleVisibility23 = () => {
    setIsVisible93(false);
  };

  // const bigDiv = () => {
  //   const ele = document.getElementById("closeOpen");
  //    const ele2 = document.getElementById("openClose");
  //   ele.style.display = "none";
  //   ele2.style.display = "block"
  //    const vari = document.getElementById("divDash");
  //     vari.style.left = "60px"
  // }

  // const smallDiv = () => {
  //   const ele = document.getElementById("closeOpen");
  //    const ele2 = document.getElementById("openClose");
  //   ele.style.display = "block";
  //   ele2.style.display = "none"
  // }

  const dash = () => {
    const vari = document.getElementById("divDash");
    vari.style.left = "300px"
  }

  // const changeOne = () => {
  //   const ele = document.getElementById("imgDashBoard");
  //   ele.src = { dashBlack };
  // }

  // const changeOneOne = () => {
  //   const ele = document.getElementById("imgDashBoard");
  //   ele.src = { whiteBlock };
  // }



  const clickss = () => {


    const ele1 = document.getElementById("checkOne");
    const ele2 = document.getElementById("checkTwo");
    const ele3 = document.getElementById("checkThree");
    const ele4 = document.getElementById("checkFour");
    const ele5 = document.getElementById("checkFive");
    const ele6 = document.getElementById("checkSix");



    if (ele1.checked) {
      let head1 = document.getElementById("headingOne").innerHTML;
      //  let head2 = document.getElementById("headAppend").innerHTML;
      //  head2 = head1;
      document.getElementById("headAppend").innerHTML = head1;
    }


    else if (ele2.checked) {
      let head1 = document.getElementById("headingTwo").innerHTML;
      document.getElementById("headAppend").innerHTML = head1;
    }

    else if (ele3.checked) {
      let head1 = document.getElementById("headingThree").innerHTML;
      document.getElementById("headAppend").innerHTML = head1;
    }

    else if (ele4.checked) {
      let head1 = document.getElementById("headingFour").innerHTML;
      document.getElementById("headAppend").innerHTML = head1;
    }


    else if (ele5.checked) {
      let head1 = document.getElementById("headingFive").innerHTML;
      document.getElementById("headAppend").innerHTML = head1;
    }

    else if (ele6.checked) {
      let head1 = document.getElementById("headingSix").innerHTML;
      document.getElementById("headAppend").innerHTML = head1;
    }


    //  else
    //   if (ele1.checked || ele2.checked || ele3.checked || ele4.checked || ele5.checked || ele6.checked) {
    //   let head1 = document.getElementById("headingOne").innerHTML;
    //   let head2 = document.getElementById("headingTwo").innerHTML;
    //   let head3 = document.getElementById("headingThree").innerHTML;
    //   let head4 = document.getElementById("headingFour").innerHTML;
    //   let head5 = document.getElementById("headingFive").innerHTML;
    //   let head6 = document.getElementById("headingSix").innerHTML;
    //   document.getElementById("headAppend").innerHTML = head1 + head2 + head3 + head4 + head5 + head6;
    // }



    else {
      document.getElementById("headAppend").innerHTML = "";
      alert("No Check Box is Clicked :(");
    }



  }


  const clickTwo = () => {

    const ele1 = document.getElementById("checkOne");
    const ele2 = document.getElementById("checkTwo");
    const ele3 = document.getElementById("checkThree");
    const ele4 = document.getElementById("checkFour");
    const ele5 = document.getElementById("checkFive");
    const ele6 = document.getElementById("checkSix");
// setArray(<BTDSCAN/>)


    if(ele1.checked){
 setArray(<BTDSCAN/>)
    }

  if (ele2.checked){
    setArray(<STDCIF/>)
  }

  if (ele3.checked){
    setArray(<B8053/>)
  }

  if (ele4.checked){
    setArray(<CIM01/>)
  }

   if (ele5.checked){
    setArray(<CIM02/>)
  }

   if (ele6.checked){
    setArray(<CIM03/>)
  }

   

  }


const viewClick = () => {
   const ele1 = document.getElementById("checkOne");
    const ele2 = document.getElementById("checkTwo");
    const ele3 = document.getElementById("checkThree");
    const ele4 = document.getElementById("checkFour");
    const ele5 = document.getElementById("checkFive");
    const ele6 = document.getElementById("checkSix");

     if(ele1.checked){
 setArray(<BTDSCAN/>)
    }

  if (ele2.checked){
    setArray(<STDCIF/>)
  }

  if (ele3.checked){
    setArray(<B8053/>)
  }

  if (ele4.checked){
    setArray(<CIM01/>)
  }

   if (ele5.checked){
    setArray(<CIM02/>)
  }

   if (ele6.checked){
    setArray(<CIM03/>)
  }


}




  return (
    <div id="divMain">
      <div id="closeOpen"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <label htmlFor="menuBar" style={{ fontSize: '30px', position: 'relative', left: '35px' }}>Menu</label>
        <button id="menuBar" onClick={toggleVisibilitySmall}><img src={menuBar} alt="Menu Bar" id="imgMenuBar" /></button>
        {/* <input type="text" /> <button></button> */}
        <br />
        <br />
        <div id="searchInpBut">
          <input type="text" placeholder="Search..." className="search-input" />
          <button class="search-button"><img src={searchIcon} alt="search" id="imgSearchIcon" /></button>
        </div>
        <br />
        <div id="divDashboard" className="divBlockOne"
        //  onMouseOver={changeOne} onMouseLeave={changeOneOne}
        >
          <img src={whiteBlock} alt="block" id="imgDashBoard" />
          <label htmlFor="imgDashBoard" className="labels">DashBoard</label>
        </div>
        <div id="divUser" className="divBlockOne">
          <img src={user} alt="user" id="imgUser" />
          <label htmlFor="imgUser" className="labels"> User </label>
        </div>
        <div id="divMessage" className="divBlockOne">
          <img src={message} alt="message" id="imgMessage" />
          <label htmlFor="imgMessage" className="labels">Message</label>
        </div>
        <div id="divAnalytics" className="divBlockOne">
          <img src={pieChart} alt="piechart" id="imgAnalytics" />
          <label htmlFor="imgAnalytics" className="labels">Analytics</label>
        </div>
        <div id="divOrder" className="divBlockOne">
          <img src={cart} alt="order" id="imgOrder" />
          <label htmlFor="imgOrder" className="labels"> Order </label>
        </div>
        <div id="divSaved" className="divBlockOne">
          <img src={saved} alt="saved" id="imgSaved" />
          <label htmlFor="imgSaved" className="labels">Saved</label>
        </div>
        <div id="divSetting" className="divBlockOne">
          <img src={setting} alt="setting" id="imgSetting" />
          <label htmlFor="imgSetting" className="labels"> Setting </label>
        </div>
        <div id="divSetting" className="divBlockOne">
          <img src={setting} alt="setting" id="imgSetting" />
          <label htmlFor="imgSetting" className="labels"> Setting </label>
        </div>
        <div id="divWidget" className="divBlockOne1"  >
          <button id="buttonWidget" onClick={toggleVisibilitywidgets}>Add Widgets + </button>
        </div>
        <br />
        <div id="divLogout" className="divBlockOne1">
          <label htmlFor="imgLogout" className="labels" id="logoutLaabel"> Logout </label>
          <img src={logout} alt="setting" id="imgLogout" />
        </div>
      </div>
      <div id="openClose"
        style={{ display: isVisibleSmall ? 'block' : 'none' }}
      >
        <button id="menuBar2" onClick={() => { toggleVisibility(); dash() }}><img src={menuBar} alt="Menu Bar" id="imgMenuBar2" /></button>
        <img src={searchIcon} alt="search" id="imgSearchIcon2" onMouseOver={toggleVisibility2} onMouseLeave={toggleVisibility3} /> <input type="text" placeholder="Search..." id="search-input2" style={{ display: isVisible2 ? 'block' : 'none' }} />
        <img src={whiteBlock} alt="block" id="imgDashBoard2" onMouseOver={toggleVisibility4} onMouseLeave={toggleVisibility5} /> <input type="text" placeholder="Dash Board..." id="search-input3" style={{ display: isVisible3 ? 'block' : 'none' }} />
        <img src={user} alt="user" id="imgUser2" onMouseOver={toggleVisibility6} onMouseLeave={toggleVisibility7} />  <input type="text" placeholder="User..." id="search-input4" style={{ display: isVisible4 ? 'block' : 'none' }} />
        <img src={message} alt="message" id="imgMessage2" onMouseOver={toggleVisibility8} onMouseLeave={toggleVisibility9} /> <input type="text" placeholder="Message..." id="search-input5" style={{ display: isVisible5 ? 'block' : 'none' }} />
        <img src={pieChart} alt="piechart" id="imgAnalytics2" onMouseOver={toggleVisibility10} onMouseLeave={toggleVisibility11} /> <input type="text" placeholder="Analytics..." id="search-input6" style={{ display: isVisible6 ? 'block' : 'none' }} />
        <img src={cart} alt="order" id="imgOrder2" onMouseOver={toggleVisibility12} onMouseLeave={toggleVisibility13} /> <input type="text" placeholder="Order..." id="search-input7" style={{ display: isVisible7 ? 'block' : 'none' }} />
        <img src={saved} alt="saved" id="imgSaved2" onMouseOver={toggleVisibility14} onMouseLeave={toggleVisibility15} /> <input type="text" placeholder="Saved..." id="search-input8" style={{ display: isVisible8 ? 'block' : 'none' }} />
        <img src={setting} alt="setting" id="imgSetting2" onMouseOver={toggleVisibility16} onMouseLeave={toggleVisibility17} /> <input type="text" placeholder="Setting..." id="search-input9" style={{ display: isVisible9 ? 'block' : 'none' }} />
        <img src={setting} alt="setting" id="imgSetting2" onMouseOver={toggleVisibility20} onMouseLeave={toggleVisibility21} /> <input type="text" placeholder="Setting..." id="search-input92" style={{ display: isVisible92 ? 'block' : 'none' }} />
        <img src={setting} alt="setting" id="imgSetting2" onMouseOver={toggleVisibility22} onMouseLeave={toggleVisibility23} /> <input type="text" placeholder="Setting..." id="search-input93" style={{ display: isVisible93 ? 'block' : 'none' }} />
        <img src={logout} alt="setting" id="imgLogout2" onMouseOver={toggleVisibility18} onMouseLeave={toggleVisibility19} /> <input type="text" placeholder="Logout..." id="search-input10" style={{ display: isVisible10 ? 'block' : 'none' }} />
      </div>

      <div id="divDash">
        <h1>Dash Board</h1>
      </div>

      <div id="anotherDiv"
        style={{ display: isVisibleWidgets ? 'block' : 'none' }}
      >
        <button id="crossButton" onClick={toggleVisibilityClose}> x </button>

        <div id="insideDivOne" className="insideDivs">
          <input type="checkbox" id="checkOne" className="checks" style={{ cursor: 'pointer' }} />
          <h1 id="headingOne">{Object.keys(json)[0]}</h1>
        </div>

        <div id="insideDivTwo" className="insideDivs">
          <input type="checkbox" id="checkTwo" className="checks" style={{ cursor: 'pointer' }} />
          <h1 id="headingTwo">{Object.keys(json)[1]}</h1>
        </div>

        <div id="insideDivThree" className="insideDivs">
          <input type="checkbox" id="checkThree" className="checks" style={{ cursor: 'pointer' }} />
          <h1 id="headingThree">{Object.keys(json)[2]}</h1>
        </div>

        <div id="insideDivFour" className="insideDivs">
          <input type="checkbox" id="checkFour" className="checks" style={{ cursor: 'pointer' }} />
          <h1 id="headingFour">{Object.keys(json)[3]}</h1>
        </div>

        <div id="insideDivFive" className="insideDivs">
          <input type="checkbox" id="checkFive" className="checks" style={{ cursor: 'pointer' }} />
          <h1 id="headingFive">{Object.keys(json)[4]}</h1>
        </div>

        <div id="insideDivSix" className="insideDivs">
          <input type="checkbox" id="checkSix" className="checks" style={{ cursor: 'pointer' }} />
          <h1 id="headingSix">{Object.keys(json)[5]}</h1>
        </div>

        <div id="checkButtons">
          <button id="viewButton" 
          // onClick={clickss}
          onClick={viewClick}
          >view</button>
          <button id="addButton">Add</button>
          <button id="cancelButton">Cancel</button>
        </div>
      </div>
      <div id="viewModel"
      // style={{display:'none'}}
      >
        <button id="viewAddButton" className="viewDivButtons">Add</button>
        <button id="viewQueryButton" className="viewDivButtons">Query</button>
        <button id="viewModifyButton" className="viewDivButtons">Modify</button>
        <button id="viewDeleteButton" className="viewDivButtons">Delete</button>
        <button id="viewCrossButton" className="viewDivButtons">x</button>
        <button id="viewPreviousButton" className="viewDivButtons">Previous</button>
        <button id="viewNextButton" className="viewDivButtons" onClick={clickTwo}>Next</button>
        <div id="divAppend">
          <h1 id="headAppend"> {array} </h1>
        </div>
      </div>
    </div>
  )
}


export default DashMenu;