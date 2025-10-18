import React from 'react';

const Navbar = () => {
    return (
        <div className='max-w-[1400px] mx-auto'>
            <div class="navbar bg-base-100 shadow-sm md:px-10">
  <div class="navbar-start">
    <div class="dropdown">
      <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabindex="0"
        class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a>Home</a></li>
      <li>
        <a href="">FAQ</a>
      </li>
      <li><a href="">ChangeLog</a></li>
      <li><a href="">Blog</a></li>
      <li><a href="">Download</a></li>
      <li><a href="">Contact</a></li>
      </ul>
    </div>
    <a class="btn btn-ghost text-xl">CS-Ticket-System</a>
  </div>
  <div class="navbar-center hidden lg:flex">
    
  </div>
  <div class="navbar-end">
    <ul class="hidden lg:flex menu menu-horizontal px-1">
      <li><a>Home</a></li>
      <li>
        <a href="">FAQ</a>
      </li>
      <li><a href="">ChangeLog</a></li>
      <li><a href="">Blog</a></li>
      <li><a href="">Download</a></li>
      <li><a href="">Contact</a></li>
    </ul>
    <button class="btn bg-[#422AD5] text-white p-4">+ New Ticket</button>
  </div>
</div>
         </div>
    );
};

export default Navbar;