//single selection
//multiple selection

import { useState } from "react";
import { data } from "./data.js";
import './style.css'

function Accordian() {
    const [selected , setSelected] = useState(null);
    const [EnableMultiSelection , setEnableMultiSelection ] = useState(false);
    const [multiple , setMultiple] = useState([]);

    function handleSingleSelection(getCurrentId){
        setSelected(getCurrentId === selected ? null : getCurrentId);
    }

    function handleMultiSelection(getCurrentId){
        let cpyMultiple = [...multiple];
        const findIndexOfCurrentId = cpyMultiple.indexOf(getCurrentId);

        console.log(findIndexOfCurrentId);
        if(findIndexOfCurrentId === -1) cpyMultiple.push(getCurrentId);
        else cpyMultiple.splice(findIndexOfCurrentId , 1);
        
        setMultiple(cpyMultiple);
         
    }


    console.log(selected , multiple);
    
    return ( 
        <div className="wrapper">
            <button onClick={()=> setEnableMultiSelection(!EnableMultiSelection)}>Enable Multiselection </button>
            <div className="accordian">
        {
            data && data.length > 0 ?
            data.map(   dataItem  => <div className="item" key={dataItem.id}> 
                <div onClick={ EnableMultiSelection ? ()=> handleMultiSelection(dataItem.id) :  ()=>handleSingleSelection(dataItem.id)} className="title">
                    <h3>{dataItem.question}</h3>
                    <span>{selected === dataItem.id ? '-' : '+'}</span>
                    </div>
                    {
                        EnableMultiSelection ? 
                        multiple.indexOf(dataItem.id) !== -1 &&
                        <div className="content">{dataItem.answer}</div> :
                        selected === dataItem.id && <div className="content">{dataItem.answer}</div>

                    }  
                    {/* {
                        selected === dataItem.id || multiple.indexOf(dataItem.id) !==1 ?
                       ( <div className="content">{dataItem.answer}</div>
                       ): null
                    } */}
                    </div>)
             : <div>no data found</div>
        }

            </div>
        </div>
     );
}

export default Accordian;