import { Link, Menu, X } from 'lucide-react';
import React, { useState } from 'react';
const navigationData = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog"
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact"
  }
];


const Navbar = () => {
  const [open, setOpen] =useState(false);
  return (
    <nav className='flex justify-between mx-auto'>
      
      <span className='flex' onClick={() => setOpen(!open)}>
        {
          open ?
              <X className='md:hidden'></X> :
              <Menu className='md:hidden'></Menu>
        }
        <ul>
          links
        </ul>
      </span>


      <ul className='md:flex hidden'>
        links 
      </ul>
      {/* <ul className='flex'>
        
        {
          navigationData.map(route => (
            <Link key={route.id} to={route.path}>
              {route.name}
            </Link>
          ))
        }
      </ul> */}

      {/* <ul className='flex'>
              {
                navigationData.map(route => <li className="mr-10">
                  <a href={route.path}>{route.name}</a>
                </li>)
              }
            </ul> */}


      {/* <ul className=''>
                <li className='mr-10'><a href="/">Home </a></li>
                <li className='mr-10'><a href="/about">About</a></li>
                <li className='mr-10'><a href="/blog">Blogs</a></li>
            </ul> */}
      <button>Sing In</button>
    </nav>
  );
};

export default Navbar;