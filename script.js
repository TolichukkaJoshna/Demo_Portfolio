   /*
   document.addEventListener("DOMContentLoaded", function() {
    const form= document.getElementById('contactForm');
    const submitBtn=form.querySelector('.submit-btn');
    const originalText=submitBtn.textContent;
    form.addEventListener('submit',function(event){
        event.preventDefault();
        submitBtn.textContent='Submitting...';
        submitBtn.style.opacity='0.7';
        submitBtn.disabled= true;

       setTimeout(()=>{
            showNotification("Your Form has been submitted successfully!",'success');
            form.reset();

            submitBtn.textContent=originalText;
            submitBtn.style.opacity='1';
            submitBtn.disabled=false;
       },1500);
    });

    function showNotification(message,type="info"){
        const notification=document.createElement("div");
        notification.className=`notification notification-${type}`;
        notification.innerHTML=`<div class="notification-content"> <span class="notification-icon">${type === "success"?"":""}</span>`<span class = "notification-message">${message}</span></div>`;

        notification.style.cssText=
        `position: fixed;
        top: 20px;
        right: 20px;
        background: ${type} === "success"
            ? "linear-gradient(135deg, #4CAF50, #45a049)"
            : "linear-gradient(135deg, #667eea, #764ba2)";
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        backdrop-filter: blur(10px);`;

        notification.querySelector("notification-content").style.cssText=`display:flex; align-items:center; gap:0.5rem;`;

        document.body.appendChild(notification);

        //Animate In
        setTimeout(() => {
            notification.style.transform="translateX(0)";

        },100);

        //Animate out
        setTimeout(()=>{
            notification.style.transform="translateX(100%)";
            setTimeout(() => {
                if(notification.parentNode){
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        },3000);

    }
    window.addEventListener("scroll",function(){
        const scrolled = this.window.pageXOffset;
        const header = this.document.querySelector("header");
        const rate=scrolled * -0.5;

        if(header){
            header.style.transform=`translateY(${rate}px)`;
        }
    });

    const subtitle=document.querySelector(".subtitle");
    if(subtitle){
        const text=subtitle.textContent;
        subtitle.textContent="";
        subtitle.style.borderRight="2px solid white";

        let i=0;
        const typeSubtitle=()=>{
            if(i<text.length){
                subtitle.textContent+=text.charAt(i);
                i++;
                setTimeout(typeSubtitle,100);
            }
            else{
                subtitle.style.borderRight="none";
            }
        };
        setTimeout(typeSubtitle,1000);
    }

    const navLinks = doucument.querySelectorAll("nav a[href =href^='#']");
    navLinks.forEach((link)=>{
        link.addEventListener("click",function(event){
            event.preventDefault();
            const targetID= this.getAttribute("href");
            const targetElement=doucument.querySelector(targetID);

            if(targetElement){
                const offsetTop=targetElement.offsetTop - 80; //adjust for fixed header length
                window.scrollTo({
                    top:offsetTop,
                    behavior:"smooth",
                });
            }
        });
    });

    const fadeInElements= document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry)=>{
                if(entry.isIntersecting){
                    setTimeout(()=> {
                        entry.target.classList.add("visible");
                    },Math.random()*200);
                }
            });
        },
        { threshold: 0.1,rootMargin: "0px 0px -50px 0px"}
    );
    fadeInElements.forEach((ele)=>observer.observe(ele));

});
*/
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("contactForm");
    const submitBtn = form.querySelector(".submit-btn");
    const originalBtnText = submitBtn.textContent;
    
    form.addEventListener("submit",function(e){
        e.preventDefault();
    
        submitBtn.textContent = "Submitting..";
        submitBtn.style.opacity = "0.7";
        submitBtn.disabled = true;
    
    
        setTimeout(()=>{
            showNotification("Your Form has been submitted successfully!","success");
            form.reset();
    
            submitBtn.textContent=originalBtnText;
            submitBtn.style.opacity="1";
            submitBtn.disabled = false;        
            },1500);
        });
        function showNotification(message,type="info"){
            const notification = document.createElement("div");
            notification.className =`notification notification-${type}`;
            notification.innerHTML = `
            <div class="notification-content">
                <span class = "notification-icon">${type === "success" ? "" : ""}</span>
                <span class = "notification-message">${message}</span>
            </div>
            `;
    
        notification.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: ${
            type === "success"
              ? "linear-gradient(135deg, #4CAF50, #45a049)"
              : "linear-gradient(135deg, #667eea, #764ba2)"
          };
          color: white;
          padding: 1rem 1.5rem;
          border-radius: 10px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          z-index: 1000;
          transform: translateX(100%);
          transition: transform 0.3s ease;
          max-width: 300px;
          backdrop-filter: blur(10px);
    `;
    
          notification.querySelector(".notification-content").style.cssText=`display:flex; align-items:center; gap:0.5rem`;
          notification.querySelector(".notification-icon").style.cssText=`font-weight:bold; font-size:1.2rem`;
          // for placing this notification in web browser
          document.body.appendChild(notification);
        //animate in
        setTimeout (()=>{
            notification.style.transform="translateX(0)";
        },100);
        //Animate out
        setTimeout(()=>{
            notification.style.transform="translateX(100%)";
            setTimeout(()=>{
                if(notification.parentNode){
                    notification.parentNode.removeChild(notification);
                }
            },300);
        },3000);
    }

            window.addEventListener("scroll",function(){
                const scrolled=window.pageYOffset;
                const header=document.querySelector("header");
                const rate=scrolled * -0.5;
                if(header){
                    header.style.transform=`translateY(${rate}px)`;
                }
            })
             const subtitle=document.querySelector(".subtitle");
             if(subtitle){
                const text=subtitle.textContent;
                subtitle.textContent="";
                subtitle.style.borderRight="2px solid white";
                let i=0;
                const typewriter = ()=>{
                    if(i<text.length){
                        subtitle.textContent += text.charAt(i);
                        i++;
                        setTimeout(typewriter,100);

                    }
                    else{
                        setTimeout(function(){
                            subtitle.style.borderRight="none";
                        },1000);
                    };
                };
                     setTimeout(typewriter,1000);  
             }
             const navLinks=document.querySelectorAll('nav a[href^="#"]');
             navLinks.forEach( (link)=>{
                link.addEventListener("click",function(e){
                    e.preventDefault();
                    const targetID=this.getAttribute("href");
                    const targetSection=document.querySelector(targetID);
                    if(targetSection){
                        const offsetTop=targetSection.offsetTop -80;
                        window.scrollTo({
                            behavior:"smooth",
                            top:offsetTop,
                        });
                    }
                });
             });
             const fadeInElements=document.querySelectorAll(".fade-in");
             const observer=new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if(entry.isIntersecting){
                            setTimeout(() => {
                                entry.target.classList.add("visible");
                            },Math.random() * 200);
                        }
                    });
                },
                {threshold:0.1, rootMargin:"0px 0px -50px 0px"}
            );
            fadeInElements.forEach((el) => observer.observe(el));
        });
  
