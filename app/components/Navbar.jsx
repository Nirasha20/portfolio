import React from 'react'

const Navbar = () => {
  return (
    <>
      <nav>
        <a href="">
            <Image src={logo} className='w-28 cursor-pointer mr-14' />
        </a>
        <ul>
            <li><a href="#top">Home</a></li>
            <li><a href="#top">About me</a></li>
            <li><a href="#top">Home</a></li>
            <li><a href="#top">Home</a></li>
            <li><a href="#top">Home</a></li>
            <li><a href="#top">Home</a></li>
        </ul>
      </nav>
    </>
  )
}

export default Navbar
