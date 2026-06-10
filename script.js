const lenis = new Lenis({
  duration: 1.3,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
  smoothTouch: true,
  touchMultiplier: 0.25
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

function splitNodes(split, key) {
  const raw = split && split[key];
  if (!raw || !raw.length) return null;
  const elements = gsap.utils.toArray(raw).filter((n) => n && n.nodeType === 1);
  return elements.length ? elements : null;
}

let resizeSyncTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeSyncTimer);
  resizeSyncTimer = setTimeout(() => {
    lenis.resize();
    ScrollTrigger.refresh();
  }, 120);
});

window.addEventListener("load", () => {
  document.fonts.ready.then(() => {
    try {

    gsap.to("#page1", {
      transform: "translateY(70%)",
      rotation: -7,
      scale: 0.7,
      ease: "power4.out",
      scrollTrigger: {
        trigger: "#page1",
        scroller: "body",
        start: "top top",
        end: "bottom -90%",
        scrub: true
      }
    });

    gsap.from("#page2", {
      transform: "translateY(0%)",
      rotation: 8.5,
      scale: 0.7,
      ease: "sine.out",
      scrollTrigger: {
        trigger: "#page1",
        scroller: "body",
        start: "top 20%",
        end: "top -90%",
        scrub: true,
      }
    });

    const split = new SplitText("#main-heading", { type: "chars" });
    const split2 = new SplitText("#heading-1", { type: "words" });
    const split3 = new SplitText("#heading-2", { type: "words" });
    const split4 = new SplitText("#page3-heading-4", { type: "words" });
    const split5 = new SplitText("#page3-heading-5", { type: "words" });
    const split6 = new SplitText("#page3-heading-6", { type: "words" });
    const split7 = new SplitText("#page3-heading-7", { type: "words" });
    const split8 = new SplitText("#page6-heading-1", { type: "chars" });
    const split9 = new SplitText("#page4-heading-1", { type: "chars" });
    const split10 = new SplitText("#page2-heading-1", { type: "chars" });
    const split11 = new SplitText("#page5-heading-1", { type: "chars" });
    const split12 = new SplitText("#loader-txt", { type: "chars" });
    const split13 = new SplitText("#page3-heading-1",{type: "chars"});
    const split14 = new SplitText("#section2-heading-1",{type: "chars"});

    const tl = gsap.timeline();
    const loaderChars = splitNodes(split12, "chars");
    if (loaderChars) {
      tl.from(loaderChars, {
        autoAlpha: 0,
        stagger: 0.05,
        scale: 0.5,
        y: 400,
        duration: 1,
        ease: "power3.out"
      });
    }
    /* Barras do loader — não incluir #loader-txt (também é um div filho) */
    tl.to("#loader > div:not(#loader-txt)", {
      height: "0vh",
      duration: 1.3,
      stagger: {
        amount: 1,
        from: "start",
        each: 0.5
      },
      ease: "power2.out"
    }, "anim");
    tl.to("#loader", { y: -980, duration: 3, ease: "power3.out" }, "anim");
    tl.to("#loader-txt", { opacity: 0, ease: "power2.out" }, "anim+=0.2");
    tl.set("#loader-txt", { display: "none" }, "anim+=1");
    tl.set("#loader", { display: "none" }, "anim+=3.1");

    const mainChars = splitNodes(split, "chars");
    if (mainChars) {
      tl.from(mainChars, {
        opacity: 0,
        y: 250,
        duration: 1,
        stagger: 0.15,
        ease: "power2.out"
      }, "anim");
    }
    tl.from("#smiley", {
      opacity: 0,
      scale: 0.5,
      ease: "expo.out"
    }, "anim+=0.3");
    tl.from("#page1-img-1", {
      opacity: 0,
      width: "0%",
      duration: 1,
      ease: "power2.out"
    }, "anim+=0.3");
    tl.from("#page1-img-2", {
      opacity: 0,
      width: "0%",
      duration: 1,
      ease: "power2.out"
    }, "anim+=0.1");
    const h1Words = splitNodes(split2, "words");
    if (h1Words) {
      tl.from(h1Words, {
        opacity: 0,
        y: 80,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out"
      }, "anim");
    }
    const h2Words = splitNodes(split3, "words");
    if (h2Words) {
      tl.from(h2Words, {
        opacity: 0,
        y: 100,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out"
      }, "anim");
    }

    const page2HeadingChars = splitNodes(split10, "chars");
    if (page2HeadingChars) gsap.from(page2HeadingChars, {
      opacity: 0,
      y: 80,
      stagger: 0.1,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#page2-heading-1",
        scroller: "body",
        start: "top 90%",
        end: "top 60%",
        scrub: 2.5,
        once: true
      }
    });
    const page3TitleChars = splitNodes(split13, "chars");
    if (page3TitleChars) gsap.from(page3TitleChars,{
      y: 120,
      autoAlpha: 0,
      duration: 1.3,
      stagger: {
        amount: 0.8,
        from: "start"
      },
      ease: "power4.out",
      scrollTrigger: {
        trigger: "#page3-heading-1",
        scroller: "body",
        start: "top 90%",
        end: "top 60%",
        scrub: 7,
        once: true
      }
    });
    const section2Chars = splitNodes(split14, "chars");
    if (section2Chars) gsap.from(section2Chars,{
      y: 120,
      autoAlpha: 0,
      duration: 1.3,
      stagger: {
        amount: 0.8,
        from: "start"
      },
      ease: "power4.out",
      scrollTrigger: {
        trigger: "#section2-heading-1",
        scroller: "body",
        start: "top 90%",
        end: "top 60%",
        scrub: 5.5,
        once: true
      }
    });
    function animateHeading(split, triggerId, offset = 0) {
      const words = splitNodes(split, "words");
      if (!words) return;
      gsap.from(words, {
        opacity: 0,
        y: 80,
        stagger: 0.1,
        ease: "sine.out",
        scrollTrigger: {
          trigger: triggerId,
          scroller: "body",
          start: `top+=${offset} 100%`,
          end: "top 40%",
          scrub: 3,
          once: true
        }
      });
    }
    animateHeading(split4, "#page3-heading-4", 0);
    animateHeading(split5, "#page3-heading-5", 50);
    animateHeading(split6, "#page3-heading-6", 100);
    animateHeading(split7, "#page3-heading-7", 150);

    const page6Chars = splitNodes(split8, "chars");
    if (page6Chars) gsap.from(page6Chars, {
      opacity: 0,
      y: 90,
      duration: 1.3,
      stagger: {
        amount: 0.8,
        from: "start"
      },
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#page6-heading-1",
        scroller: "body",
        start: "top 90%",
        end: "top 40%",
        scrub: 7,
        once: true
      }
    });

    const page4TitleChars = splitNodes(split9, "chars");
    if (page4TitleChars) gsap.from(page4TitleChars, {
      opacity: 0,
      y: 120,
      stagger: 0.04,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#page4-heading-1",
        scroller: "body",
        start: "top 100%",
        end: "bottom 40%",
        scrub: 2,
        once: true
      }
    });

    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: "#page4-heading-2",
        scroller: "body",
        start: "top 110%",
        end: "bottom 40%",
        scrub: 2,
        once: true
      }
    });
    tl2.from("#page4-heading-2", { opacity: 0, ease: "power2.out" }, "anim")
      .from("#page4-heading-3", { opacity: 0, ease: "power2.out" }, "anim")
      .from("#page4-heading-4", { opacity: 0, ease: "power2.out" }, "anim")
      .from("#page4-heading-5", { opacity: 0, ease: "power2.out" }, "anim");

    const page5HeadingChars = splitNodes(split11, "chars");
    if (page5HeadingChars) gsap.from(page5HeadingChars, {
      opacity: 0,
      y: 120,
      duration: 1.3,
      stagger: {
        amount: 0.5,
        from: "start"
      },
      ease: "expo.out",
      scrollTrigger: {
        trigger: "#page5-heading-1",
        scroller: "body",
        start: "top 90%",
        end: "top 60%",
        scrub: 7,
        once: true
      }
    });

    const waveBoxDivs = document.querySelectorAll("#wave-box div");
    if (waveBoxDivs.length) gsap.from(waveBoxDivs, {
      y: 80,
      opacity: 0,
      stagger: 0.3,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#page4",
        scroller: "body",
        start: "top 80%",
        end: "top 10%",
        scrub: 1
      }
    });
    const page5WaveDivs = document.querySelectorAll("#page5-wave-box div");
    if (page5WaveDivs.length) gsap.from(page5WaveDivs, {
      y: 80,
      opacity: 0,
      stagger: 0.3,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#page6",
        scroller: "body",
        start: "top 70%",
        end: "top 20%",
        scrub: 1.5
      }
    });

    const tl3 = gsap.timeline({ paused: true, reversed: true });
    tl3.to("#middle-nav", { opacity: 0, ease: "power2.out" }, "anim")
      .to("#overlay", { top: "40%", duration: 1, ease: "power2.out" }, "anim")
      .from("#overlay-nav", { opacity: 0, y: -60, ease: "power2.out" }, "anim+=0.5")
      .from("#overlay-links", { opacity: 0, y: -60, ease: "power2.out" }, "anim+=0.6");

    const middleNavBtn = document.getElementById("middle-nav");
    const closeBtn = document.getElementById("close");
    if (middleNavBtn && closeBtn) {
      middleNavBtn.addEventListener("click", () => {
        gsap.set("#overlay", { visibility: "visible" });
        tl3.play();
      });
      closeBtn.addEventListener("click", () => {
        tl3.reverse();
        tl3.eventCallback("onReverseComplete", () => {
          gsap.set("#overlay", { visibility: "hidden" });
        });
      });
      middleNavBtn.addEventListener("mouseenter", () => {
        gsap.to("#line-1", { rotation: -40, ease: "power2.out" });
        gsap.to("#line-2", { rotation: 40, ease: "power2.out" });
      });
      middleNavBtn.addEventListener("mouseleave", () => {
        gsap.to("#line-1", { rotation: 0, ease: "power2.out" });
        gsap.to("#line-2", { rotation: 0, ease: "power2.out" });
      });
    }

    /* Cursor customizado: antes só acima de 1024px — sumia em notebook com zoom/janela menor */
    try {
      if (window.matchMedia("(pointer: fine)").matches) {
        Shery.mouseFollower({ skew: false, duration: 1, ease: "power2.out" });
      }
    } catch (e) {
      console.warn("Shery.mouseFollower:", e);
    }

    Shery.makeMagnet("#left-nav", {
      ease: "cubic-bezier(0.23, 1, 0.320, 1)",
      duration: 1,
    });

    } catch (err) {
      console.error(err);
      gsap.set("#loader", { display: "none" });
      gsap.set("#loader-txt", { display: "none" });
    }
  }).catch(() => {
    gsap.set("#loader", { display: "none" });
    gsap.set("#loader-txt", { display: "none" });
  });

  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    lenis.resize();
  });

  const tracker = document.querySelector("#tracker");
  const smiley = document.querySelector("#smiley");
  const cloudPanorama = document.querySelector("#cloud-panorama");

  /* Panorama: nuvem desliza horizontalmente no wrapper (mouse continua só no #smiley) */
  if (
    cloudPanorama &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    gsap.fromTo(
      cloudPanorama,
      { x: "-10vw" },
      {
        x: "10vw",
        duration: 18,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      }
    );
  }

  /* Nuvem ao lado de "QUEM SOMOS": panorama guiado pelo scroll (scrub) */
  const page3CloudNearQuemSomos = document.querySelector("#page3-img-3 img");
  const page3QuemSomos = document.querySelector("#page3-heading-3");
  if (
    page3CloudNearQuemSomos &&
    page3QuemSomos &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    gsap.fromTo(
      page3CloudNearQuemSomos,
      { x: "-10vw" },
      {
        x: "10vw",
        ease: "none",
        scrollTrigger: {
          trigger: page3QuemSomos,
          scroller: "body",
          start: "top 90%",
          end: "top 35%",
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      }
    );
  }

  /* Nuvem de baixo (#page3-img-4): panorama no scroll, direita → esquerda */
  const page3CloudBottom = document.querySelector("#page3-img-4 img");
  const page3CloudBottomWrap = document.querySelector("#page3-img-4");
  if (
    page3CloudBottom &&
    page3CloudBottomWrap &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    gsap.fromTo(
      page3CloudBottom,
      { x: "10vw" },
      {
        x: "-10vw",
        ease: "none",
        scrollTrigger: {
          trigger: page3CloudBottomWrap,
          scroller: "body",
          start: "top 92%",
          end: "top 28%",
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      }
    );
  }

  if (tracker && smiley) {
    tracker.addEventListener("mousemove", (e) => {
      const{width, height, left, top} = tracker.getBoundingClientRect();
      const x = e.clientX - left- width/ 2;
      const y = e.clientY - top- height/ 2;

      gsap.to(smiley,{
        x: x/5,
        y: y/5,
        duration: 0.6,
        ease: "power3.out"
      });
    });
    tracker.addEventListener("mouseleave", (e) => {
      gsap.to(smiley,{
        x: 0,
        y: 0,
        duration: 1,
        ease: "power2.out"
      });
    });
  }
  gsap.from("#page4-video",{
    rotate: -7,
    scale: 0.75,
    autoAlpha: 0,
    duration: 1.3,
    ease: "power4.out",
    scrollTrigger: {
      trigger: "#page4-video",
      scroller: "body",
      start: "top 75%",
      end: "top -80%",
      scrub: 2,
      once: true
    }
  });
});

document.fonts.ready.then(() => {
  try {
    const wrapper = document.querySelector(".Horizontal");
    const text = document.querySelector(".Horizontal__text");

    if (wrapper && text) {
      const splitHorizontal = SplitText.create(text, { type: "chars,words" });
      const horizChars = splitNodes(splitHorizontal, "chars");

      if (horizChars && horizChars.length) {
        const scrollTween = gsap.to(text, {
          xPercent: -100,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            pin: true,
            end: "+=5000px",
            scrub: true
          }
        });

        horizChars.forEach((char) => {
          if (!char || char.nodeType !== 1) return;
          gsap.from(char, {
            yPercent: "random(-200,200)",
            rotation: "random(-20,20)",
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: char,
              containerAnimation: scrollTween,
              start: "left 100%",
              end: "left 30%",
              scrub: 1
            }
          });
        });
      }
    }
  } catch (err) {
    console.error(err);
  }
  ScrollTrigger.refresh();
  lenis.resize();
});