import React from 'react';

const Nav = () => {
    return (
        <div>
            <div className="navbar mt-3">
                <div className="navbar-start">
                    <a className="btn bt-angular text-xl">
                        <span>GET HYPED</span>
                    </a>
                </div>
                
                <div className="navbar-end lg:hidden">
                    <div className="dropdown dropdown-end"> 
                        <div 
                            tabIndex={0} 
                            role="button" 
                            className="btn btn-ghost bg-[#ecb6fa]"
                        >
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                className="h-5 w-5" 
                                fill="none" 
                                viewBox="0 0 24 24" 
                                stroke="currentColor"
                            >
                                <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth="2" 
                                    d="M4 6h16M4 12h8m-8 6h16" 
                                />
                            </svg>
                        </div>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content font-bold 
                                      bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow 
                                      left-auto right-0">
                            <li><button className='nav-btn'>Expertises</button></li>
                            <li><button className='nav-btn'>Work</button></li>
                            <li><button className='nav-btn'>About</button></li>
                            <li><button className='nav-btn'>Contact</button></li>
                            <li className="mt-2">
                                <a className="btn bg-[#ecb6fa] w-full justify-between">
                                    Get Results 
                                    <span className='bg-white p-2 h-[30px] rounded-xl'>🔥</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex bg-white rounded-lg">
                    <ul className="menu menu-horizontal px-1 gap-3 font-bold">
                        <li><button className='nav-btn'>Expertises</button></li>
                        <li><button className='nav-btn'>Work</button></li>
                        <li><button className='nav-btn'>About</button></li>
                        <li><button className='nav-btn'>Contact</button></li>
                    </ul>
                </div>
                <div className="navbar-end px-3 hidden lg:flex">
                    <a className="btn bg-[#ecb6fa] px-3 get-results-btn">
                        Get Results 
                        <button className='bg-white p-2 h-[30px] rounded-xl fire'>🔥</button>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Nav;