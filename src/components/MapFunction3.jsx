function MapFunction3() {
    let product=[
        {id:1,pname:"Laptop",price:40000,brand:"HP"},
        {id:2,pname:"TV",price:30000,brand:"LG"},
        {id:3,pname:"AC",price:60000,brand:"Samsung"},
        {id:4,pname:"Mobile",price:20000,brand:"Apple"},
        {id:5,pname:"Watch",price:5000,brand:"Fossil"},
    ]
  return (
    <table border={1}>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Brand</th>
            </tr>
            {product.map((pr,i)=><tr key={i}>
                <td>{pr.id}</td>
                <td>{pr.pname}</td>
                <td>{pr.price}</td>
                <td>{pr.brand}</td>
            </tr>)}
        </thead>
    </table>
  )
}

export default MapFunction3