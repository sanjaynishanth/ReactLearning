import PropTypes from "prop-types";

function OneofSample(props){
    const {color}=props;

    return(
        <div style={{backgroundColor:color, padding:"10px"}}>
            oneofsample
        </div>
    )
}

export default OneofSample;

OneofSample.prototype={
    color:PropTypes.oneOf(["red","green","orange"]).isRequired,
};
