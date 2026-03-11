import react from "react";
import './home.css';

export default function Home(){
    return(
        <div className="watsapp-web">
            <div className="outer-main-box">
                <div className="left-box">
                   <div className="left-box-upper-box">
                    <div className="upper-disc">
                        <div className="profile">
                        <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"></img>
                        <h3>Chats</h3>
                        </div>
                        <div>
                            <div className="right-upper-image">
                            <img src="https://cdn.iconscout.com/icon/free/png-256/free-message-box-icon-download-in-svg-png-gif-file-formats--chat-typing-communication-pack-network-icons-2768519.png?f=webp"></img>
                            <img  src="https://cdn.iconscout.com/icon/premium/png-256-thumb/more-vertical-3582863-2999039.png"  ></img>                     
                        </div>
                        </div>
                    </div>
                    <div className="search-box">
                         <button class="search-btn">⌕</button>
                        <input type="text" placeholder="Search or start a new chat"></input>
                         
                    </div>
                   </div>
                   <div className="left-box-bottom-box">
                    <a href="#pr-1">
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMGltYWdlfGVufDB8fDB8fHww"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                                <a href="#chat1">
                            <h3>Jhone Doe</h3>
                            </a>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            <p>WHAT!!!!</p>
                            </div>
                        </div>
                    </div>
                    </a>

                    <a href="#pr-2">
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://media.istockphoto.com/id/1437816897/photo/business-woman-manager-or-human-resources-portrait-for-career-success-company-we-are-hiring.jpg?s=612x612&w=0&k=20&c=tyLvtzutRh22j9GqSGI33Z4HpIwv9vL_MZw_xOE19NQ="></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                                <a href="#chat2">
                            <h3>Alice souhnam</h3>
                            </a>
                            <p>12:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            <p>How are u???</p>
                            </div>
                        </div>
                    </div>
                    </a>
                    <a href="#pr-3">
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>elena gilbert</h3>
                            <p>11:30</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            <p>i'll buy it next time</p>
                            </div>
                        </div>
                    </div>
                    </a>
                    <a href="#pr-4">
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://media.istockphoto.com/id/1411901680/photo/happy-man-toothy-smile-positive-emotion-avatar.jpg?s=612x612&w=0&k=20&c=H7YtE74Fs0CuGYftk0UtPYdZtO3VgBF5cX2HYmCI0C4="></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>lilly rose</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            {/* <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img> */}
                            <p>is there anything through you can see?</p>
                            </div>
                        </div>
                    </div>
                    </a>
                    <a href="#pr-5">
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://t3.ftcdn.net/jpg/04/35/60/96/360_F_435609640_poYfXAFPGdFscp4Y3Yyj2e5eHgRipauV.jpg"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>miliie bobby</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            {/* <p>WHAT!!!!</p> */}
                            </div>
                        </div>
                    </div>
                    </a>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://t3.ftcdn.net/jpg/12/98/83/60/360_F_1298836039_whqHL6PmGZ09r86QgUQ5cxXwkwzzTzrI.jpg"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>will samhatan</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            <p>it's for 22.56$.you'll get it fo free</p>
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://t4.ftcdn.net/jpg/05/14/72/33/360_F_514723373_cIDcULXKOjW0yld18ENeWtFe5maDrQ4k.jpg"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>Caroline</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            {/* <p>WHAT!!!!</p> */}
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://t4.ftcdn.net/jpg/04/71/81/37/360_F_471813743_JkC9gdrU59suHrcZcG1owSQtra3gVWf3.jpg"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>bonnie bennet</h3>
                            <p>4:50</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            {/* <p>WHAT!!!!</p> */}
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>rhyle</h3>
                            <p>2:00</p>
                            </div>
                            <div className="flex-tick">
                            {/* <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img> */}
                            <p>i am working for it right now</p>
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>greta rutherford</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            <p>WHAT!!!!</p>
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>sam carpenter</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            {/* <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img> */}
                            <p>Great</p>
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShCQtc-R5EzdrP58976kOXcQT9t1VY_X19UoGoDA6zMj8zrV9am8clWN05W0zZ5W1J50U&usqp=CAU"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>helly sam</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            {/* <p>WHAT!!!!</p> */}
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDmLV7mrOOLZJTREDQw9ySWr_5E5go7rVsNR7AFaSFGmJCzvu19S3ruReS_yF5_LlWhbc&usqp=CAU"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>samantha</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            <p>WHAT!!!!</p>
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mz361MwZnFbSjpU4lFmfMT_u2fEdZmCamizTkcgzr8PJkrWx4tkGGarCsNBPBMU7Qyg&usqp=CAU"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>Jhone Doe</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            <p>WHAT!!!!</p>
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVyGERVnE8utb3XnW0k77tAGZIeFRyD581CEixCby2edKYcYfmdieI2e5uKLRMa7EmCo0&usqp=CAU"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>Jhone Doe</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            <p>WHAT!!!!</p>
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpSHBvdJQaZfKLDXrIQ3aYSKs0S0qacGH5dfxXJfAZbEl43e4bUpH3x3GznUXX5TzkZ_s&usqp=CAU"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                            <h3>Jhone Doe</h3>
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            <p>WHAT!!!!</p>
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    <div className="content-left-box">
                        <div className="profile-pic">
                        <img src="https://img.freepik.com/premium-photo/teenager-guy-is-studio-shoot_53876-52257.jpg?ga=GA1.1.1657563717.1737619873&semt=ais_hybrid&w=740"></img>
                        </div>
                        <div className="about-profile">
                            <div className="flex-username">
                                
                            <h3>Jhone Doe</h3>
                        
                            <p>10:00</p>
                            </div>
                            <div className="flex-tick">
                            <img src="https://www.svgrepo.com/show/520692/double-tick.svg"></img>
                            <p>WHAT!!!!</p>
                            </div>
                        </div>
                    </div>
                        <div className="line"></div>
                    
                   </div>
                </div>
                <div className="right-box">
                <div className="right-box-upper-box">
                    <div id="pr-1" className="profile-content">
                        <div className="profile-content-image">
                       <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMGltYWdlfGVufDB8fDB8fHww"></img>
                          <h3>Jhone Doe</h3>
                         
                         </div>
                         <div className="profile-content-right">
                            <img src="https://cdn-icons-png.flaticon.com/512/237/237510.png"></img>
                            <img  src="https://cdn.iconscout.com/icon/premium/png-256-thumb/more-vertical-3582863-2999039.png"  ></img>                     
                        </div>
                    </div>
                    <div id="pr-2" className="profile-content">
                        <div className="profile-content-image">
                           <img src="https://media.istockphoto.com/id/1437816897/photo/business-woman-manager-or-human-resources-portrait-for-career-success-company-we-are-hiring.jpg?s=612x612&w=0&k=20&c=tyLvtzutRh22j9GqSGI33Z4HpIwv9vL_MZw_xOE19NQ="></img>
                         <h3>Alice souhnam</h3>                         
                         </div>
                         <div className="profile-content-right">
                            <img src="https://cdn-icons-png.flaticon.com/512/237/237510.png"></img>
                            <img  src="https://cdn.iconscout.com/icon/premium/png-256-thumb/more-vertical-3582863-2999039.png"  ></img>                     
                        </div>
                    </div>
                    <div id="pr-3" className="profile-content">
                        <div className="profile-content-image">
                        <img src="https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg"></img>
                         <h3>Elena Gilbert</h3>                         
                         </div>
                         <div className="profile-content-right">
                            <img src="https://cdn-icons-png.flaticon.com/512/237/237510.png"></img>
                            <img  src="https://cdn.iconscout.com/icon/premium/png-256-thumb/more-vertical-3582863-2999039.png"  ></img>                     
                        </div>
                    </div>
                    <div id="pr-4" className="profile-content">
                        <div className="profile-content-image">
                            <img src="https://media.istockphoto.com/id/1411901680/photo/happy-man-toothy-smile-positive-emotion-avatar.jpg?s=612x612&w=0&k=20&c=H7YtE74Fs0CuGYftk0UtPYdZtO3VgBF5cX2HYmCI0C4="></img>

                         <h3>lilly rose</h3>                         
                         </div>
                         <div className="profile-content-right">
                            <img src="https://cdn-icons-png.flaticon.com/512/237/237510.png"></img>
                            <img  src="https://cdn.iconscout.com/icon/premium/png-256-thumb/more-vertical-3582863-2999039.png"  ></img>                     
                        </div>
                    </div>
                    <div id="pr-5" className="profile-content">
                        <div className="profile-content-image">
                                <img src="https://t3.ftcdn.net/jpg/04/35/60/96/360_F_435609640_poYfXAFPGdFscp4Y3Yyj2e5eHgRipauV.jpg"></img>

                         <h3>miliie bobby</h3>                         
                         </div>
                         <div className="profile-content-right">
                            <img src="https://cdn-icons-png.flaticon.com/512/237/237510.png"></img>
                            <img  src="https://cdn.iconscout.com/icon/premium/png-256-thumb/more-vertical-3582863-2999039.png"  ></img>                     
                        </div>
                    </div>
                </div>
                <div className="right-box-middle-box"> 
                <div id="chat1"  className="chat-box">
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>hey!</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>What you doing??</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>how have you been??</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>Great</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>What about you??</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>Some days are tought though its great here</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>hey!</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>What you doing??</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>how have you been??</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>Great</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>What about you??</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>Some days are tought though its great here</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>Great</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>What about you??</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>Some days are tought though its great here</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>Great</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>What about you??</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>Some days are tought though its great here</span>
                                </div>
                              </div>
                </div>
               
                <div id="chat2"  className="chat-box">
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>Do you know how much it is for??</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>not sure</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>Do you want to purchase it??</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>kind of not</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span> but you can say that though</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>is that so</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>Might assume that it is for gift</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>pretty much</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>it is great thing to be gifted</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>That is what i also think</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>What about you??</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>Some days are tought though its great here</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>Great</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>What about you??</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>Some days are tought though its great here</span>
                                </div>
                              </div>
                              <div className="chat-text l">
                                <div className="chat">
                                    <span>Great</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>What about you??</span>
                                </div>
                              </div>
                              <div className="chat-text r">
                                <div className="chat">
                                    <span>Some days are tought though its great here</span>
                                </div>
                              </div>
                </div>
                </div>
                 
                <div className="right-box-bottom-box">
                    <div className="inner-right-bottom">
                    <p>😊</p>
                    <input type="text"></input>
                    <img src="https://www.citypng.com/public/uploads/preview/microphone-mic-vocal-sound-black-icon-hd-png-701751695037651vlicflcg1s.png"></img>
                    </div>

                </div>
                </div>
                </div>
            </div>

        
    )
}