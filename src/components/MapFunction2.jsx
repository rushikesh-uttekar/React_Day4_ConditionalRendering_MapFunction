function MapFunction2(){

    let strarr=['abc','xyz','rst','uvw']

    return(
        <>
            {strarr.map((s,i)=>
                <h2 key={i}>{i}:{s}</h2>
            )}
        </>
    )
}

export default MapFunction2