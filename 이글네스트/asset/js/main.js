
const visual1 = gsap.timeline({
    scrollTrigger:{
        trigger:".sc-visual",
        start:"0% 0%",
        end:"1000% 100%",
        // markers:true,
        scrub:0,
    }
})
visual1.to('.sc-visual',{
    height: 0
})


const values1 = gsap.timeline({
    scrollTrigger:{
        trigger:".sc-values",
        start:"0% 0%",
        end:"20% 20%",
        // markers:true,
        scrub:0,
    }
})
values1
.to('.sc-values .values-title .text',{
    scaleX: 0.5,
    scaleY: 0.5,
})



const about1 = gsap.timeline({
    scrollTrigger:{
        trigger:".sc-about",
        start:"0% 0%",
        end:"80% 100%",
        // markers:true,
        scrub:0,
    }
})
about1
.to('.sc-about .right .info-item:nth-child(1)',{
    opacity:1,
    x: 0,  
})
.to('.sc-about .right .info-item:nth-child(2)',{
    opacity:1,
    x: 0,  
})
.to('.sc-about .right .info-item:nth-child(3)',{
    opacity:1,
    x: 0,  
})
.to('.sc-about .right .info-item:nth-child(4)',{
    opacity:1,
    x: 0,  
})

// gsap.to(".sc-enjoy .title-color", {
//     scrollTrigger: {
//     trigger: ".sc-enjoy",   
//     start: "0% 0%", 
//      markers:true,
//     scrub: 0,              
// },
//     color: rgb(244, 147, 32)       
// });



gsap.to('.sc-enjoy .head-area .title-color',{
    scrollTrigger:{
        trigger:".sc-enjoy",
        start:"0% 10%",
        end:"90% 100%",
        // markers:true,
        scrub:0,
        invalidateOnRefresh:true
    },
     color: "rgb(244, 147, 32)"  
})




const room1 = gsap.timeline({
    scrollTrigger:{
        trigger:".sc-room",
        start:"0% 0%",
        end:"80% 80%",
        // markers:true,
        scrub:0,
    }
})
room1
.to('.sc-room .info-item:nth-child(1)',{
    opacity:1,
    x: 0,  
})
.to('.sc-room .info-item:nth-child(2)',{
    opacity:1,
    x: 0,  
})
.to('.sc-room .info-item:nth-child(3)',{
    opacity:1,
    x: 0,  
})
.to('.sc-room .info-item:nth-child(4)',{
    opacity:1,
    x: 0,  
})

 var swiper2 = new Swiper(".sc-room .room-slide", {
      pagination: {
        el: ".swiper-pagination",
        type: "progressbar",
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });



const yoga1 = gsap.timeline({
    scrollTrigger:{
        trigger:".sc-yoga .sticky-wrap",
        start:"0% 0%",
        end:"80% 100%",
        // markers:true,
        scrub:0,
    }
})
yoga1
.to('.sc-yoga .cont-yoga1 .yoga-title',{
    opacity: 0,
    delay:1
})
.to('.sc-yoga .cont-yoga1 .video',{
    scale: 1,
},'a')
.to('.sc-yoga .cont-yoga1 .yoga-sub',{
     color: "rgb(255, 250, 231)"
},'a')




var swiper1 = new Swiper('.sc-event .event-slide', {
  freeMode: true,
  loop: true,
  autoplay: {
    delay: 0,
    disableOnInteraction: false
  },
  speed: 2000,
  slidesPerView: 'auto',
  spaceBetween: 16,

});
const wrapper = document.querySelector('.sc-event .swiper-wrapper');

wrapper.addEventListener('mouseenter', () => {
  wrapper.style.animationPlayState = 'paused';
});

wrapper.addEventListener('mouseleave', () => {
  wrapper.style.animationPlayState = 'running';
});

const event1 = gsap.timeline({ 
    scrollTrigger:{ 
        trigger:".sc-event", 
        start:"0% 50%", 
        end:"0% 0%", 
        // markers:true, 
    }
})
event1
.to('.sc-event .word:nth-child(1)',{ 
    opacity: 1, 
    transform: "translate3d(0px, 0%, 0px) rotateX(0deg)" 
})
.to('.sc-event .word:nth-child(2)',{ 
    opacity: 1, 
    transform: "translate3d(0px, 0%, 0px) rotateX(0deg)" 
})
.to('.sc-event .word:nth-child(3)',{ 
    opacity: 1, 
    transform: "translate3d(0px, 0%, 0px) rotateX(0deg)" 
})
.to('.sc-event .word:nth-child(4)',{ 
    opacity: 1, 
    transform: "translate3d(0px, 0%, 0px) rotateX(0deg)" 
})
.to('.sc-event .word:nth-child(5)',{ 
    opacity: 1, 
    transform: "translate3d(0px, 0%, 0px) rotateX(0deg)" 
})
.to('.sc-event .word:nth-child(6)',{ 
    opacity: 1, 
    transform: "translate3d(0px, 0%, 0px) rotateX(0deg)" 
})
.to('.sc-event .word:nth-child(7)',{ 
    opacity: 1, 
    transform: "translate3d(0px, 0%, 0px) rotateX(0deg)" 
})


const quote1 = gsap.timeline({
    scrollTrigger:{
        trigger:".sc-quote",
        start:"0% 0%",
        end:"100% 100%",
        // markers:true,
        scrub:0,
    }
})
quote1
.to('.sc-quote .quote-mark',{
    opacity: 1,
    filter: "blur(0px)",
    duration: 1,

})
.to('.sc-quote .quote-text .span .word',{
    opacity: 1,
    filter: "blur(0px)",
    duration: 1,
    stagger: 0.15,
})


$('.sc-team .team-item').click(function(){ 
    $(this).find('.item-hide').addClass('show');
    $('.hide-bg').addClass('show'); 
    $('body').addClass('scroll-hide');
});


$('.sc-team .item-hide .btn-close').click(function(e){
    e.stopPropagation();
    $(this).closest('.item-hide').removeClass('show');
    $('.hide-bg').removeClass('show'); 
    $('body').removeClass('scroll-hide');
});



const dance1 = gsap.timeline({ 
    scrollTrigger:{ 
        trigger:".sc-dance", 
        start:"0% 0%", 
        end:"100% 100%", 
        markers:true, 
        scrub:0,
        // onEnter:function(){
        //      $('.sc-dance').addClass('on');
        // },
        // onLeaveBack:function(){
        //     $('.sc-dance').removeClass('on');
        // }
    }
})
dance1
.to('.sc-dance',{ 
    backgroundColor: "rgb(14, 36, 4)" 
},'a')
.to('.sc-dance .video-area .video',{ 
    scale: 0.5, 
},'a')
.to('.sc-dance .video-area .video:nth-child(1)',{ 
    y: "-100%",
})
.to('.sc-dance .video-area .video:nth-child(2)',{ 
    y: "-100%",
})
.to('.sc-dance .video-area .video:nth-child(3)',{ 
    y: "-100%",
})
.to('.sc-dance .video-area .video:nth-child(4)',{ 
    y: "-100%",
})
.to('.sc-dance .video-area .video:nth-child(5)',{ 
    y: "-100%",
})
.to('.sc-dance .video-area .video:nth-child(6)',{ 
    y: "-100%",
})

$('.btn-down').click(function(e){
    e.preventDefault();

    if($(this).hasClass('on')){
        $('.btn-down').removeClass('on').siblings('.down').stop().slideUp();

    }else{  
        $('.btn-down').removeClass('on').siblings('.down').stop().slideUp();
        $(this).addClass('on').siblings('.down').stop().slideDown();
    }
})