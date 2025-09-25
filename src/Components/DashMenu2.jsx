// import React, { useState } from "react";
// import './DashMenu.css';
// import menuBar from './Images/menuBar.png';
// import searchIcon from './Images/searchIcon.png';
// import whiteBlock from './Images/whiteBlock.png';
// import user from './Images/user.png';
// import message from './Images/message.png';
// import pieChart from './Images/pieChart.png';
// import cart from './Images/cart.png';
// import saved from './Images/saved.png';
// import setting from './Images/setting.png';
// import logout from './Images/logout.png';

// import CIM01 from "./CIM01";
// import BTDSCAN from "./BTDSCAN";
// import STDCIF from "./STDCIF";
// import B8053 from "./B8053";
// import CIM02 from "./CIM02";
// import CIM03 from "./CIM03";

// const DashMenu2 = () => {
//   const json = {
//     "BTDSCAN": {},
//     "STDCIF": {},
//     "B8053": {},
//     "CIM01": {},
//     "CIM02": {},
//     "CIM03": {}
//   };

//   const [isVisible, setIsVisible] = useState(true);
//   const [isVisibleSmall, setIsVisibleSmall] = useState(false);
//   const [isVisibleWidgets, setIsVisibleWidgets] = useState(false);
//   const [selectedCheckbox, setSelectedCheckbox] = useState(null);
//   const [selectedHeading, setSelectedHeading] = useState('');
//   const [array, setArray] = useState(null);

//   // Hover input visibilities
//   const [hoverInputs, setHoverInputs] = useState({});

//   const toggleVisibility = () => {
//     setIsVisible(true);
//     setIsVisibleSmall(false);
//   };

//   const toggleVisibilitySmall = () => {
//     setIsVisible(false);
//     setIsVisibleSmall(true);
//   };

//   const toggleVisibilityWidgets = () => setIsVisibleWidgets(true);
//   const toggleVisibilityClose = () => setIsVisibleWidgets(false);

//   const toggleHover = (key, show) => {
//     setHoverInputs(prev => ({ ...prev, [key]: show }));
//   };

//   const viewClick = () => {
//     if (!selectedCheckbox) {
//       alert("No Check Box is Clicked :(");
//       setSelectedHeading('');
//       setArray(null);
//       return;
//     }

//     const indexMap = {
//       check1: 0,
//       check2: 1,
//       check3: 2,
//       check4: 3,
//       check5: 4,
//       check6: 5,
//     };

//     const index = indexMap[selectedCheckbox];
//     const heading = Object.keys(json)[index];
//     setSelectedHeading(heading);

//     const components = [<BTDSCAN />, <STDCIF />, <B8053 />, <CIM01 />, <CIM02 />, <CIM03 />];
//     setArray(components[index]);
//   };

//   const clickTwo = viewClick;

//   return (
//     <div id="divMain">
//       <div id="closeOpen" style={{ display: isVisible ? 'block' : 'none' }}>
//         <label htmlFor="menuBar" style={{ fontSize: '30px', position: 'relative', left: '35px' }}>Menu</label>
//         <button id="menuBar" onClick={toggleVisibilitySmall}>
//           <img src={menuBar} alt="Menu Bar" id="imgMenuBar" />
//         </button>

//         <br /><br />
//         <div id="searchInpBut">
//           <input type="text" placeholder="Search..." className="search-input" />
//           <button className="search-button"><img src={searchIcon} alt="search" id="imgSearchIcon" /></button>
//         </div>

//         <br />

//         {/* Sidebar items */}
//         <div className="divBlockOne"><img src={whiteBlock} alt="block" /><label className="labels">DashBoard</label></div>
//         <div className="divBlockOne"><img src={user} alt="user" /><label className="labels">User</label></div>
//         <div className="divBlockOne"><img src={message} alt="message" /><label className="labels">Message</label></div>
//         <div className="divBlockOne"><img src={pieChart} alt="piechart" /><label className="labels">Analytics</label></div>
//         <div className="divBlockOne"><img src={cart} alt="order" /><label className="labels">Order</label></div>
//         <div className="divBlockOne"><img src={saved} alt="saved" /><label className="labels">Saved</label></div>
//         <div className="divBlockOne"><img src={setting} alt="setting" /><label className="labels">Setting</label></div>
//         <div className="divBlockOne"><img src={setting} alt="setting" /><label className="labels">Setting</label></div>

//         <div className="divBlockOne1"><button id="buttonWidget" onClick={toggleVisibilityWidgets}>Add Widgets +</button></div>
//         <br />
//         <div className="divBlockOne1"><label className="labels">Logout</label><img src={logout} alt="logout" /></div>
//       </div>

//       <div id="openClose" style={{ display: isVisibleSmall ? 'block' : 'none' }}>
//         <button id="menuBar2" onClick={toggleVisibility}>
//           <img src={menuBar} alt="Menu Bar" id="imgMenuBar2" />
//         </button>

//         {[
//           { key: 'search', src: searchIcon, placeholder: 'Search...' },
//           { key: 'dashboard', src: whiteBlock, placeholder: 'Dash Board...' },
//           { key: 'user', src: user, placeholder: 'User...' },
//           { key: 'message', src: message, placeholder: 'Message...' },
//           { key: 'analytics', src: pieChart, placeholder: 'Analytics...' },
//           { key: 'order', src: cart, placeholder: 'Order...' },
//           { key: 'saved', src: saved, placeholder: 'Saved...' },
//           { key: 'setting1', src: setting, placeholder: 'Setting...' },
//           { key: 'setting2', src: setting, placeholder: 'Setting...' },
//           { key: 'setting3', src: setting, placeholder: 'Setting...' },
//           { key: 'logout', src: logout, placeholder: 'Logout...' }].map(({ key, src, placeholder }) => (

//             <div key={key}>
//           {/* <React.Fragment key={key}> */}
//             <img
//               src={src}
//               alt={key}
//               onMouseOver={() => toggleHover(key, true)}
//               onMouseLeave={() => toggleHover(key, false)}
//             />
//             <input
//               type="text"
//               placeholder={placeholder}
//               style={{ display: hoverInputs[key] ? 'block' : 'none' }}
//             />
//           {/* </React.Fragment> */}
//           </div>
//         ))}
//       </div>

//       <div id="divDash"><h1>Dash Board</h1></div>

//       <div id="anotherDiv" style={{ display: isVisibleWidgets ? 'block' : 'none' }}>
//         <button id="crossButton" onClick={toggleVisibilityClose}>x</button>
//         {Object.keys(json).slice(0, 6).map((key, index) => (
//           <div key={key} className="insideDivs">
//             <input
//               type="checkbox"
//               id={`check${index + 1}`}
//               className="checks"
//               checked={selectedCheckbox === `check${index + 1}`}
//               onChange={() => setSelectedCheckbox(`check${index + 1}`)}
//               style={{ cursor: 'pointer' }}
//             />
//             <h1 id={`heading${index + 1}`}>{key}</h1>
//           </div>
//         ))}
//         <div id="checkButtons">
//           <button id="viewButton" onClick={viewClick}>View</button>
//           <button id="addButton">Add</button>
//           <button id="cancelButton">Cancel</button>
//         </div>
//       </div>

//       <div id="viewModel">
//         <button className="viewDivButtons">Add</button>
//         <button className="viewDivButtons">Query</button>
//         <button className="viewDivButtons">Modify</button>
//         <button className="viewDivButtons">Delete</button>
//         <button className="viewDivButtons">x</button>
//         <button className="viewDivButtons">Previous</button>
//         <button className="viewDivButtons" onClick={clickTwo}>Next</button>

//         <div id="divAppend">
//           <h1 id="headAppend">{selectedHeading}</h1>
//           {array}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashMenu2;







///////////////////////////////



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

// const DashMenu2 = ({ json }) => {
const DashMenu2 = () => {

    const json = {
        "A": "BTDSCAN",
        "B": "STDCIF",
        "C": "B8053",
        "D": "CIM01",
        "E": "CIM02",
        "F": "CIM03"
    }

    const [isVisible, setIsVisible] = useState(true);
    const [isVisibleSmall, setIsVisibleSmall] = useState(false);
    const [isVisibleWidgets, setIsVisibleWidgets] = useState(false);

    const [selectedCheckbox, setSelectedCheckbox] = useState(null);
    const [selectedHeading, setSelectedHeading] = useState('');
    const [array, setArray] = useState(null);


    const [isVisible2, setIsVisible2] = useState(false);
    const [isVisible3, setIsVisible3] = useState(false);
    const [isVisible4, setIsVisible4] = useState(false);
    const [isVisible5, setIsVisible5] = useState(false);
    const [isVisible6, setIsVisible6] = useState(false);
    const [isVisible7, setIsVisible7] = useState(false);
    const [isVisible8, setIsVisible8] = useState(false);
    const [isVisible9, setIsVisible9] = useState(false);
    const [isVisible10, setIsVisible10] = useState(false);
    const [isVisible92, setIsVisible92] = useState(false);
    const [isVisible93, setIsVisible93] = useState(false);

    const toggleVisibility2 = () => {
        setIsVisible2(!isVisible2);
    };
    const toggleVisibility3 = () => {
        setIsVisible2(false);
    };


    const toggleVisibility4 = () => {
        setIsVisible3(!isVisible2);
    };
    const toggleVisibility5 = () => {
        setIsVisible3(false);
    };

    const toggleVisibility6 = () => {
        setIsVisible4(!isVisible2);
    };
    const toggleVisibility7 = () => {
        setIsVisible4(false);
    };


    const toggleVisibility8 = () => {
        setIsVisible5(!isVisible2);
    };
    const toggleVisibility9 = () => {
        setIsVisible5(false);
    };


    const toggleVisibility10 = () => {
        setIsVisible6(!isVisible2);
    };
    const toggleVisibility11 = () => {
        setIsVisible6(false);
    };

    const toggleVisibility12 = () => {
        setIsVisible7(!isVisible2);
    };
    const toggleVisibility13 = () => {
        setIsVisible7(false);
    };

    const toggleVisibility14 = () => {
        setIsVisible8(!isVisible2);
    };
    const toggleVisibility15 = () => {
        setIsVisible8(false);
    };


    const toggleVisibility16 = () => {
        setIsVisible9(!isVisible2);
    };
    const toggleVisibility17 = () => {
        setIsVisible9(false);
    };

    const toggleVisibility18 = () => {
        setIsVisible10(!isVisible2);
    };
    const toggleVisibility19 = () => {
        setIsVisible10(false);
    };

    const toggleVisibility20 = () => {
        setIsVisible92(!isVisible92);
    };
    const toggleVisibility21 = () => {
        setIsVisible92(false);
    };

    const toggleVisibility22 = () => {
        setIsVisible93(!isVisible93);
    };
    const toggleVisibility23 = () => {
        setIsVisible93(false);
    };

    const toggleVisibility = () => {
        setIsVisible(true);
        setIsVisibleSmall(false);
        const vari = document.getElementById("divDash");
        vari.style.left = "300px"
    };

    const toggleVisibilitySmall = () => {
        setIsVisible(false);
        setIsVisibleSmall(true);
        const vari = document.getElementById("divDash");
        vari.style.left = "100px"
    };

    const toggleVisibilitywidgets = () => {
        setIsVisibleWidgets(true);
                setIsVisible(false);

    };

    const toggleVisibilityClose = () => {
        setIsVisibleWidgets(false);
    };





//   let arr = [];
//     let map = new Map();
   
//     for (let i = 0; i < container.length; i++) {
 
//         if (container[i].checked) {
//             arr.push(container[i].id)
//         }
 
 
//     }
//     for (let i = 0; i < arr.length; i++) {
 
 
//         let data = document.getElementById(arr[i]).parentElement.children[1].innerText;
//         map.set(arr[i], data);
//     }






    const viewClick = () => {
        if (!selectedCheckbox) {
            alert("No Check Box is Clicked :(");
            setSelectedHeading('');
            setArray(null);
            return;
        }

        // const ele1 = document.getElementById("checkOne");
        // const ele2 = document.getElementById("checkTwo");
        // const ele3 = document.getElementById("checkThree");
        // const ele4 = document.getElementById("chechFour");
        // const ele5 = document.getElementById("chechFive");
        // const ele6 = document.getElementById("checkSix");

        // if(ele1.checked && ele2.checked){

        // }

        const indexMap = {
            checkOne: 0,
            checkTwo: 1,
            checkThree: 2,
            checkFour: 3,
            checkFive: 4,
            checkSix: 5,
        };

        for (let i = 0; i < indexMap.length; i++) {

            const index = indexMap[selectedCheckbox];
            const heading = Object.keys(json)[index];
            setSelectedHeading(heading);

            const components = [<BTDSCAN />, <STDCIF />, <B8053 />, <CIM01 />, <CIM02 />, <CIM03 />];
            setArray(components[index]);
        }
    };

    const clickNext = viewClick;
    // const clickPrevious = clickNext;


    return (
        <div id="divMain">
            <div id="closeOpen" style={{ display: isVisible ? 'block' : 'none' }}>
                <label htmlFor="menuBar" style={{ fontSize: '30px', position: 'relative', left: '35px' }}>Menu</label>
                <button id="menuBar" onClick={toggleVisibilitySmall}><img src={menuBar} alt="Menu Bar" id="imgMenuBar" /></button>
                <br /><br />
                <div id="searchInpBut">
                    <input type="text" placeholder="Search..." className="search-input" />
                    <button className="search-button"><img src={searchIcon} alt="search" id="imgSearchIcon" /></button>
                </div>
                <br />


                <div id="divDashboard" className="divBlockOne"><img src={whiteBlock} alt="block" id="imgDashBoard" /><label htmlFor="imgDashBoard" className="labels">DashBoard</label></div>
                <div id="divUser" className="divBlockOne"><img src={user} alt="user" id="imgUser" /><label htmlFor="imgUser" className="labels">User</label></div>
                <div id="divMessage" className="divBlockOne"><img src={message} alt="message" id="imgMessage" /><label htmlFor="imgMessage" className="labels">Message</label></div>
                <div id="divAnalytics" className="divBlockOne"><img src={pieChart} alt="piechart" id="imgAnalytics" /><label htmlFor="imgAnalytics" className="labels">Analytics</label></div>
                <div id="divOrder" className="divBlockOne"><img src={cart} alt="order" id="imgOrder" /><label htmlFor="imgOrder" className="labels">Order</label></div>
                <div id="divSaved" className="divBlockOne"><img src={saved} alt="saved" id="imgSaved" /><label htmlFor="imgSaved" className="labels">Saved</label></div>
                <div id="divSetting" className="divBlockOne"><img src={setting} alt="setting" id="imgSetting" /><label htmlFor="imgSetting" className="labels">Setting</label></div>
                <div id="divSetting" className="divBlockOne"><img src={setting} alt="setting" id="imgSetting" /><label htmlFor="imgSetting" className="labels">Setting</label></div>

                <div id="divWidget" className="divBlockOne1"><button id="buttonWidget" onClick={toggleVisibilitywidgets}>Add Widgets +</button></div>
                <br />
                <div id="divLogout" className="divBlockOne1"><label htmlFor="imgLogout" className="labels" id="logoutLaabel">Logout</label><img src={logout} alt="logout" id="imgLogout" /></div>
            </div>

            <div id="openClose" style={{ display: isVisibleSmall ? 'block' : 'none' }}>
                <button id="menuBar2" onClick={toggleVisibility}><img src={menuBar} alt="Menu Bar" id="imgMenuBar2" /></button>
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

            <div id="divDash"><h1>Dash Board</h1></div>

            <div id="anotherDiv" style={{ display: isVisibleWidgets ? 'block' : 'none' }}>
                <button id="crossButton" onClick={toggleVisibilityClose}>x</button>

                {/* {Object.keys(json).slice(0, 6).map((key, index) => (
                    <div key={key} className="insideDivs">
                        <input
                            type="checkbox"
                            id={`check${index + 1}`}
                            className="checks"
                            style={{ cursor: 'pointer' }}
                            checked={selectedCheckbox === `check${index + 1}`}
                            onChange={() => setSelectedCheckbox(`check${index + 1}`)}
                        />
                        <h1 id={`heading${index + 1}`}>{key}</h1>
                    </div>
                ))} */}


                <div id="insideDivOne" className="insideDivs">
                    <input type="checkbox" id="checkOne" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkOne`}
                        onChange={() => setSelectedCheckbox(`checkOne`)} />
                    <h1 id="headingOne">{Object.keys(json)[0]}</h1>
                </div>

                <div id="insideDivTwo" className="insideDivs">
                    <input type="checkbox" id="checkTwo" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkTwo`}
                        onChange={() => setSelectedCheckbox(`checkTwo`)} />
                    <h1 id="headingTwo">{Object.keys(json)[1]}</h1>
                </div>

                <div id="insideDivThree" className="insideDivs">
                    <input type="checkbox" id="checkThree" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkThree`}
                        onChange={() => setSelectedCheckbox(`checkThree`)} />
                    <h1 id="headingThree">{Object.keys(json)[2]}</h1>
                </div>

                <div id="insideDivFour" className="insideDivs">
                    <input type="checkbox" id="checkFour" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkFour`}
                        onChange={() => setSelectedCheckbox(`checkFour`)} />
                    <h1 id="headingFour">{Object.keys(json)[3]}</h1>
                </div>

                <div id="insideDivFive" className="insideDivs">
                    <input type="checkbox" id="checkFive" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkFive`}
                        onChange={() => setSelectedCheckbox(`checkFive`)} />
                    <h1 id="headingFive">{Object.keys(json)[4]}</h1>
                </div>

                <div id="insideDivSix" className="insideDivs">
                    <input type="checkbox" id="checkSix" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkSix`}
                        onChange={() => setSelectedCheckbox(`checkSix`)} />
                    <h1 id="headingSix">{Object.keys(json)[5]}</h1>
                </div>

                <div id="checkButtons">
                    <button id="viewButton" onClick={viewClick}>View</button>
                    <button id="addButton">Add</button>
                    <button id="cancelButton">Cancel</button>
                </div>
            </div>

            <div id="viewModel">
                <button id="viewAddButton" className="viewDivButtons">Add</button>
                <button id="viewQueryButton" className="viewDivButtons">Query</button>
                <button id="viewModifyButton" className="viewDivButtons">Modify</button>
                <button id="viewDeleteButton" className="viewDivButtons">Delete</button>
                <button id="viewCrossButton" className="viewDivButtons">x</button>
                <button id="viewPreviousButton" className="viewDivButtons"
                // onClick={clickPrevious}
                >Previous</button>
                <button id="viewNextButton" className="viewDivButtons" onClick={clickNext}>Next</button>

                <div id="divAppend">
                    <h1 id="headAppend">{selectedHeading}</h1>
                    {array}
                </div>
            </div>
        </div>
    );
};

export default DashMenu2;









//////////////////////















