function Demo2(){
    let isShow=true;

    return(
        <>
            {isShow? <h2>Condition is True</h2>:<h2>Condition is False</h2>}
        </>
    )
}

export default Demo2