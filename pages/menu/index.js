import Menupage from "@/components/templates/Menupage"

function index( {data}) {
  return (
    <Menupage data={data}/>
  )
}

export default index

export async function getStaticProps(){
    const res=await fetch("http://localhost:4000/data");
    const data=await res.json();

    return{
        props: {data},
        revalidate:10 ,
    }
}