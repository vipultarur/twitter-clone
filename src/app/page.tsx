import Feed from "@/componets/Feed"
import Image from "@/componets/Image"
import Share from "@/componets/Share"
import Link from "next/link"
const Homepage = () => {
  return (
    <div className=''>
      <div className="px-4 pt-4 flex justify-between text-gray-500 font-bold border-b-[1px] border-gray-00">
        <Link className="pb-3 flex items-center border-b-4 border-blue-400" href="/">For You</Link>
        <Link className="pb-3 flex items-center " href="/">Following</Link>
        <Link className="pb-3 flex items-center " href="/">React.js</Link>
        <Link className="pb-3 flex items-center " href="/">Javascript</Link>
        <Link className="pb-3 flex items-center " href="/">Css</Link>
      </div>
      <Share/>
      <Feed/>
    </div>
  )
}

export default Homepage