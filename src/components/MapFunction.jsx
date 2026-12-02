function MapFunction1(){
    let numarr=[9,1,5,7,6,3];
    return(
        <>
            {numarr.map((nu,i)=>(
                <h2 key={i}>{i}:{nu}</h2>
            ))}
        </>
    )
}

export default MapFunction1