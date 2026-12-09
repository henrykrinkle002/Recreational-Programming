import {useState, useRef, useEffect } from "react";

// import { Proposal } from "@lib/supabase";

export default function ValentinesProposal() {

  const [index, setIndex] = useState(0);
  const [isBurning, setIsBurning] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const divRef = useRef<HTMLDivElement | null>(null);
  const noButtonBasePositionRef = useRef<{ left: number; top: number } | null>(null);
  const noButtonDodgingRef = useRef(false);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0});

  useEffect(() => {
    const handleResize = () => {
      const button = noBtnRef.current;
      const area = divRef.current;
      if (!button || !area) return;

      const buttonRect = button.getBoundingClientRect();
      const areaRect = area.getBoundingClientRect();
      const baseLeft = buttonRect.left - noOffset.x;
      const baseTop = buttonRect.top - noOffset.y;

      noButtonBasePositionRef.current = { left: baseLeft, top: baseTop };

      const minLeft = Math.max(areaRect.left, 0);
      const maxLeft = Math.max(
        minLeft,
        Math.min(areaRect.right, window.innerWidth) - buttonRect.width
      );
      const minTop = Math.max(areaRect.top, 0);
      const maxTop = Math.max(
        minTop,
        Math.min(areaRect.bottom, window.innerHeight) - buttonRect.height
      );
      const targetLeft = Math.min(maxLeft, Math.max(minLeft, buttonRect.left));
      const targetTop = Math.min(maxTop, Math.max(minTop, buttonRect.top));

      noButtonDodgingRef.current = false;

      setNoOffset({
        x: targetLeft - baseLeft,
        y: targetTop - baseTop,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [noOffset]);

      const handleYesClick = () => {
        setIsAccepted(true);
      };

      const Button_Labels = [
        "Will you be my valentine?",
        "Are you certain?",
        "Would you truly turn me away?",
        "Do you really mean to say no?",
        "Did you mean to press the other button?",
        "How dare you, say no?",
        "Would you leave me in the dark?",
        "Can you truly cast me aside?",
        "Will you turn away from me like the rest?",
        "Do you not see how much I need you?"
      ]

     

      const handleNoClick = () => {
        setIndex((prev) => (prev + 1) % Button_Labels.length);
      }
      
      const scorchMarks = [
      "radial-gradient(circle at 22% 28%, rgba(75, 75, 75, 0.75) 0%, rgba(45, 45, 45, 0.45) 18%, transparent 34%)",
      "radial-gradient(circle at 78% 70%, rgba(65, 65, 65, 0.8) 0%, rgba(35, 35, 35, 0.5) 22%, transparent 40%)",
      "radial-gradient(circle at 65% 24%, rgba(55, 55, 55, 0.85) 0%, rgba(30, 30, 30, 0.55) 26%, transparent 46%)",
      "radial-gradient(circle at 30% 45%, rgba(45, 45, 45, 0.9) 0%, rgba(25, 25, 25, 0.65) 30%, transparent 52%)",
      "radial-gradient(circle at 55% 24%, rgba(55, 55, 55, 0.85) 0%, rgba(30, 30, 30, 0.55) 26%, transparent 46%)",
      "radial-gradient(circle at 70% 46%, rgba(45, 45, 45, 0.9) 0%, rgba(25, 25, 25, 0.65) 30%, transparent 52%)",
      "radial-gradient(circle at 50% 50%, rgba(30, 30, 30, 0.92) 0%, rgba(15, 15, 15, 0.75) 38%, transparent 62%)",
      "radial-gradient(circle at 48% 48%, rgba(10, 10, 10, 0.98) 0%, rgba(0, 0, 0, 0.96) 65%, rgba(0, 0, 0, 0.92) 100%)",      
    ]

      const maxNoClicks = Button_Labels.length;
      // const progress = Math.min(index / maxNoClicks, 1);

      const activeMarksCount = Math.min(
        // Math.ceil(progress * scorchMarks.length),
        index,
        scorchMarks.length
      )
      const isFullyBlack = index >= maxNoClicks;

      const activeBackground = isFullyBlack ? "linear-gradient(to bottom right, #040420, #000000)"
          : [
            ...scorchMarks.slice(0, activeMarksCount),
            "var(--heart-beat)", 
          ].join(", "); 

      const fireRadius = [
      "radial-gradient(circle 75px at 22% 78%, rgba(75, 75, 75, 0.75) 0%, rgba(45, 45, 45, 0.45) 18%, transparent 34%)",
      "radial-gradient(circle 55px at 38% 40%, rgba(65, 65, 65, 0.8) 0%, rgba(35, 35, 35, 0.5) 10%, transparent 40%)",
      "radial-gradient(circle 55px at 65% 24%, rgba(55, 55, 55, 0.85) 0%, rgba(30, 30, 30, 0.55) 26%, transparent 46%)",
      "radial-gradient(circle 35px at 30% 86%, rgba(45, 45, 45, 0.9) 0%, rgba(25, 25, 25, 0.65) 30%, transparent 52%)",
      "radial-gradient(circle 20px at 55% 14%, rgba(55, 55, 55, 0.85) 0%, rgba(30, 30, 30, 0.55) 26%, transparent 46%)",
      "radial-gradient(circle 63px at 70% 76%, rgba(45, 45, 45, 0.9) 0%, rgba(25, 25, 25, 0.65) 30%, transparent 52%)",
      "radial-gradient(circle 74px at 50% 50%, rgba(30, 30, 30, 0.92) 0%, rgba(15, 15, 15, 0.75) 38%, transparent 62%)",
      "radial-gradient(circle 45px at 48% 48%, rgba(10, 10, 10, 0.98) 0%, rgba(0, 0, 0, 0.96) 65%, rgba(0, 0, 0, 0.92) 100%)",      
      "radial-gradient(circle 46px at 22% 28%, rgba(75, 75, 75, 0.75) 0%, rgba(45, 45, 45, 0.45) 18%, transparent 34%)",
      "radial-gradient(circle 77px at 78% 30%, rgba(65, 65, 65, 0.8) 0%, rgba(35, 35, 35, 0.5) 22%, transparent 40%)",
      "radial-gradient(circle 90px at 65% 24%, rgba(55, 55, 55, 0.85) 0%, rgba(30, 30, 30, 0.55) 26%, transparent 46%)",
      ]; 

      const fireMask = isFullyBlack ? 
              "none" : 
              activeMarksCount === 0 ? 
              "linear-gradient(transparent, transparent)" : 
              fireRadius
                  .slice(0, activeMarksCount)
                       .join(", ");
      
   



      // useEffect(() => {
        const handleAreaMouseMove = (e: React.MouseEvent<HTMLElement>, forceDodge = false) => {
          const btn = noBtnRef.current;
          const area = divRef.current;

          if (!btn || !area) return;

          const btnRect = btn.getBoundingClientRect();
          const areaRect = area.getBoundingClientRect();
          
          noButtonBasePositionRef.current ??= {
            left: btnRect.left - noOffset.x,
            top: btnRect.top - noOffset.y,
          };
          
          
          const triggerRadius = 200;
          const distanceX = Math.max(btnRect.left - e.clientX, 0, e.clientX - btnRect.right);
          const distanceY = Math.max(btnRect.top - e.clientY, 0, e.clientY - btnRect.bottom);
          const distance = Math.hypot(distanceX, distanceY);

          let directionX = btnRect.left + btnRect.width / 2 - e.clientX;
          let directionY = btnRect.top + btnRect.height / 2 - e.clientY;
          const directionLength = Math.hypot(directionX, directionY);
          if (directionLength === 0) {
            directionX = 1;
            directionY = 0;
          } else {
            directionX /= directionLength;
            directionY /= directionLength;
          }
          if (distance >= triggerRadius) {
            noButtonDodgingRef.current = false;
            return;
          }
          if (!forceDodge && noButtonDodgingRef.current) return;


          noButtonDodgingRef.current = true;

          const pushDistance = 200;
          const minLeft = areaRect.left;
          const maxLeft = Math.min(areaRect.right, window.innerWidth) - btnRect.width;
          const minTop = areaRect.top;
          const maxTop = Math.min(areaRect.bottom, window.innerHeight) - btnRect.height;
          
          
          const clamp = (value: number, min: number, max: number) =>
            Math.min(Math.max(min, value), max);
          
          let targetLeft = clamp(btnRect.left + directionX * pushDistance, minLeft, maxLeft);
          let targetTop = clamp(btnRect.top + directionY * pushDistance, minTop, maxTop);
          
          const reachedSide =
            btnRect.left <= minLeft + 1 ||
            btnRect.left >= maxLeft - 1 ||
            btnRect.top <= minTop + 1 ||
            btnRect.top >= maxTop - 1 ||
            targetLeft <= minLeft + 1 ||
            targetLeft >= maxLeft - 1 ||
            targetTop <= minTop + 1 ||
            targetTop >= maxTop - 1;

          if (reachedSide) {
            targetLeft = minLeft + Math.random() * Math.max(0, maxLeft - minLeft);
            targetTop = minTop + Math.random() * Math.max(0, maxTop - minTop);
          }
          
          setNoOffset({
            x: targetLeft - noButtonBasePositionRef.current.left,
            y: targetTop - noButtonBasePositionRef.current.top,
          });
        
          };
        // return () => window.removeEventListener("mousemove", handleAreaMouseMove);
  
      


      const handleReturnClick = () => {
        setIsAccepted(false);
        setIndex(0);
        setIsBurning(false);
      }



  return (
  <main className="relative">
  <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none select-none">
    {/* <div className="absolute inset-0 fog-layer-1"/>
    <div className="absolute inset-0 fog-layer-2"/> */}

      <div className="absolute w-full h-full fog-top-band-a"/>
      <div className="absolute w-full h-full fog-top-band-b"/>
      <div className="absolute w-full h-full fog-top-band-c"/>

   </div>
    <div ref={divRef}
    className="scene-bg min-h-screen w-screen flex items-center justify-center bg-linear-to-b from-[var(--color-purple-5000)] from-15% to-red-500" role="region">
      <div className="absolute inset-0 bg-black/70 pointer-events-none"/>
      {!isAccepted ? (
      <div 
        onMouseMove = {handleAreaMouseMove}
      className="main-scene-bg z-20 mb-[-30px] from-pink-200 to-red-900  rounded-3xl h-[1000px] w-[850px] border-ink border-[18px]">
         <div className=" flex flex-col justify-start items-center py-60">
            <p className="px-35 max-t-display text-center text-font" style={{marginBottom: 8*index-8}}>
              <link rel="preconnect" href="https://fonts.googleapis.com"/>
              <link rel="preconnect" href="https://fonts.gstatic.com"/>
              <link href="https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&display=swap" rel="stylesheet"/>
              <span data-theme="classic-rose" className="relative text-font text-[var(--text-color)] underline-wavy">You, </span><br/>
              <span data-theme="classic-rose" className="inline-block mt-5 font-bold text-[var(--text-color)]">{Button_Labels[index]}</span>
            </p>
          
            <div 
            className="absolute flex items-start my-[330px] button:hover gap-18">
              <button
              onClick= {handleYesClick} 
              disabled = {isFullyBlack} 
              style={{
                backgroundImage: activeBackground, 
                boxShadow: index > 0 && !isFullyBlack ? "0 0 14px rgba(180, 83, 9, 0.45)" : undefined,
                backgroundSize: "cover",
                backgroundPosition: "center 45%"
                }} 
              className= {`buttonYes inset-0 relative bg-gradient-to-br from-white-100 to-amber-100 shadow-lg ${isBurning ? "animate-gothic-burn" : ""}`}>              
                <div className="absolute inset-0 rounded-4xl mx-[0.01rem] ml-[-1px] mb-[-1px] bg-black/75 pointer-events-none" />
                <span data-theme="classic-rose" 
                  className="inline-block absolute top-1/2 button-text mx-[-30px] my-[-30px] text-white" 
                  style={{backgroundBlendMode: "overlay"}}>Yes</span>  
                
                {(activeMarksCount > 0) && (
                  <img src="https://media1.tenor.com/m/8fpqBIFXC0IAAAAd/fire-flames.gif" 
                        className="fire fire:hover absolute burnUp my-[-130px] mx-[-45px] rounded-full min-w-40 min-h-55 mix-blend-screen" 
                        style={{maskImage: fireMask, WebkitMaskImage: fireMask}}
                        alt=""/> 
                )}
              </button>
              {/*       */}
              <div> 
                <button
                ref = {noBtnRef}
                onClick = {handleNoClick} 
                onMouseEnter={(e) => handleAreaMouseMove(e, true)}
                style={{
                  backgroundImage: "var(--heart-stab)", 
                  backgroundSize: "cover",
                  backgroundPosition: "center 55%",
                  transform: `translate(${noOffset.x}px, ${noOffset.y}px)`,
                  transition: "transform 150ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }} 
                className= {`relative buttonNo min-h-30 bg-gradient-to-br from-pink-900 to-red-400 shadow-lg`}>
                  <div className="absolute inset-0 rounded-4xl bg-black/55 pointer-events-none" /> 

                  <span className="relative text-white button-text button-text:hover">No</span> {/**/}
                </button>
              </div>
            </div>
         </div> 
      </div>
          )
    :
      <div className="acceptance-bg mr-18 mb-10 from-pink-200 to-red-900  rounded-3xl h-[850px] w-[550px] border-ink border-[18px]">
            <p className=" py-5 px-3 max-t-display text-center text-[2.25rem] text-font">
              <link rel="preconnect" href="https://fonts.googleapis.com"/>
              <link rel="preconnect" href="https://fonts.gstatic.com"/>
              <link href="https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&display=swap" rel="stylesheet"/>
              <span data-theme="classic-rose" className="relative text-font text-[var(--text-color)] text-[40px]">Even the Phantom's patience has its limits… yet here you are. Finally, </span><br/>
              <span data-theme="classic-rose" className="font-bold text-[var(--text-color)] text-[40px] ">ThanK you.</span>
             </p>
              <div className="flex flex-col  items-center">
                <button className=" button_return rounded-4xl bg-gradient-to-br from-gray-100 to-black"
                style={{                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
                  borderBottomColor: "black",
                  borderColor: "black"
                }} 
                onClick={handleReturnClick}>
                  <span  className="text-white text-font text-[30px]">Return</span>
                </button>
              </div>
      </div>} 
    </div> 
   </main>
  )
{/* <button className="bg-pink-500 hover:bg-pink-600 text-brown font-bold rounded-full text-1g py-3 px-10 transition-all duration-200 transform hover:scale-110 shadow-lg" 
            onClick={handleYesClick}>
              Yes
            </button>
            <button className="bg-pink-700 hover:bg-pink-1900 text-pink-700 font-bold py-3 px-10 rounded-full text-lf shadow-lg"
            ref={noButtonRef}
            onMouseEnter={moveNoButton}
            onTouchStart={moveNoButton}
            style={getButtonStyle()}>
              No
            </button> */}
}

 
      