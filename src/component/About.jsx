import React from 'react'


const About = () => {

    const [scale, setScale] = React.useState(false);
    

   
  return (
    <div className='w-full p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black'>
      <h1 className='from-neutral-50 text-[4vw] leading-[4.5vw] tracking-tight'>
        We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.
      </h1>

      <div className='flex w-full border-t-2 pt-10  mt-20 border-[#6d7941]  gap-80'></div>
      <div className='flex gap-70 text-lg'>
        <div className='mt-10 flex'>What you can expect:</div>
        <div className='flex-col mt-10 '>
          <div className='w-80 flex-col'>We don't just make slides. We shape strategy, storytelling, design scalable brand systems, and build presentations that make people say: "I want in!"</div> <br />
          <div className='w-80 flex-col'>Our clients make the world go round – from deep tech, aerospace and robotics to music festivals and Michelin-starred restaurants.</div> <br />
          <div className='w-80 flex-col'>Since 2019, we've been the go-to partner for Yahoo, Medallia, Uber, Lexus, Salience Labs, Trawa and AllThingsGo.</div>
        </div>

        <div className='mt-50 flex-col'>
          <div>S:</div>
          <div className='flex-col underline'> 
            <a href="">Instagram</a><br />
            <a href="">Facebook</a><br />
            <a href="">Github</a><br />
            <a href="">WhatsApp</a>
          </div>
        </div>
      </div>

      <div className='w-full border-t-2 pt-10  mt-20 border-[#6d7941] flex gap-80'>
        <div className='w-1/2'>
          <h1 className='text-6xl font-semibold'>our services:</h1>
          <button
            onClick={() => setScale(!scale)}
            
            className='flex items-center gap-6 px-10 py-4 mt-8 bg-zinc-900 rounded-full text-white'
          >
            READ MORE
            <div
                 
              className='w-3 h-3 bg-zinc-100 rounded-full'
            ></div>
          </button>
        </div>
        <div className='w-1/2 h-[60vh] rounded-3xl bg-red-600'>
          <img
            style={{
              transition: "transform 0.5s",
              transform: scale ? "scale(1.2)" : "scale(1)"
            }}
            className='w-fit h-[60vh] rounded-3xl'
            src="https://media.istockphoto.com/id/1438634414/photo/business-women-laptop-and-and-happy-team-in-office-for-web-design-collaboration-and-training.jpg?s=612x612&w=0&k=20&c=8e5Wj1tvb4thQCJixGcDRztDtvmuw8x0sO1Fvx8SKyI="
            alt=""
          />
        </div>
      </div>
    </div>
  )
}

export default About