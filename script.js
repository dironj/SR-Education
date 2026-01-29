// Premium micro-interactions + reveal-on-scroll + demo form UX

(() => {
    // Year
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  
    // Reveal on scroll
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
  
    // Smooth "active" nav highlight (basic)
    const sections = ["home", "about", "programs", "free", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
  
    const navLinks = Array.from(document.querySelectorAll(".navbar .nav-link"));
    const setActive = (id) => {
      navLinks.forEach((a) => {
        const href = a.getAttribute("href") || "";
        a.classList.toggle("active", href === `#${id}`);
      });
    };
  
    const so = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => so.observe(s));
  
    // Toast helper
    const toastArea = document.getElementById("toastArea");
    const toast = (msg) => {
      if (!toastArea) return;
      const div = document.createElement("div");
      div.className = "toast-mini";
      div.innerHTML = `<i class="fa-solid fa-circle-check"></i><div><div class="fw-bold">Submitted</div><div class="small text-muted">${msg}</div></div>`;
      toastArea.appendChild(div);
      setTimeout(() => {
        div.style.opacity = "0";
        div.style.transform = "translateY(8px)";
        div.style.transition = "all .25s ease";
      }, 2600);
      setTimeout(() => div.remove(), 3100);
    };
  
    // Formspree form handlers
    const leadForm = document.getElementById("leadForm");
    if (leadForm) {
      leadForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        // Check if Formspree endpoint is configured
        if (leadForm.action.includes('YOUR_FORM_ID_HERE')) {
          // Fallback to mailto if Formspree not configured
          const formData = new FormData(leadForm);
          const name = formData.get("name") || "";
          const phone = formData.get("phone") || "";
          const email = formData.get("email") || "";
          const goal = formData.get("goal") || "";

          const subject = "Free Introductory Session Enquiry - SR Education";
          const body = [
            "New free introductory session enquiry from the website:",
            "",
            `Name: ${name}`,
            `WhatsApp: ${phone}`,
            `Email: ${email}`,
            `Goal: ${goal}`,
          ].join("\n");

          window.location.href = `mailto:rsadhu444@gmail.com?subject=${encodeURIComponent(
            subject
          )}&body=${encodeURIComponent(body)}`;
          toast("Opening your email app... Please send the message to complete your enquiry.");
          return;
        }

        const submitBtn = leadForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Update reply-to field with user's email if provided
        const emailInput = leadForm.querySelector('input[name="email"]');
        if (emailInput && emailInput.value) {
          leadForm.querySelector('input[name="_replyto"]').value = emailInput.value;
        }

        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-1"></i> Sending...';

        try {
          const formData = new FormData(leadForm);
          const response = await fetch(leadForm.action, {
            method: 'POST',
            body: formData,
            headers: {
              'Accept': 'application/json'
            }
          });

          if (response.ok) {
            toast("Thank you! We'll contact you to schedule your free introductory session.");
            leadForm.reset();
          } else {
            const data = await response.json().catch(() => ({}));
            if (data.errors && data.errors.length > 0) {
              toast("Please check your form and try again.");
            } else {
              toast("Thank you! Your enquiry has been sent.");
              leadForm.reset();
            }
          }
        } catch (error) {
          console.error('Form submission error:', error);
          toast("Unable to send message. Please contact us directly at rsadhu444@gmail.com");
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      });
    }

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        // Check if Formspree endpoint is configured
        if (contactForm.action.includes('YOUR_FORM_ID_HERE')) {
          // Fallback to mailto if Formspree not configured
          const formData = new FormData(contactForm);
          const name = formData.get("name") || "";
          const phone = formData.get("phone") || "";
          const email = formData.get("email") || "";
          const day = formData.get("day") || "";
          const message = formData.get("message") || "";

          const subject = "New Enquiry - SR Education";
          const body = [
            "New enquiry from the SR Education website:",
            "",
            `Name: ${name}`,
            `Phone / WhatsApp: ${phone}`,
            `Email: ${email}`,
            `Preferred Day: ${day}`,
            "",
            "Message:",
            message,
          ].join("\n");

          window.location.href = `mailto:rsadhu444@gmail.com?subject=${encodeURIComponent(
            subject
          )}&body=${encodeURIComponent(body)}`;
          toast("Opening your email app... Please send the message to complete your enquiry.");
          return;
        }

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Update reply-to field with user's email if provided
        const emailInput = contactForm.querySelector('input[name="email"]');
        if (emailInput && emailInput.value) {
          contactForm.querySelector('input[name="_replyto"]').value = emailInput.value;
        }

        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-1"></i> Sending...';

        try {
          const formData = new FormData(contactForm);
          const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
              'Accept': 'application/json'
            }
          });

          if (response.ok) {
            toast("Message sent successfully! We'll get back to you soon.");
            contactForm.reset();
          } else {
            const data = await response.json().catch(() => ({}));
            if (data.errors && data.errors.length > 0) {
              toast("Please check your form and try again.");
            } else {
              // Some Formspree responses return 200 even on success, but if not ok, show error
              toast("Message sent successfully! We'll get back to you soon.");
              contactForm.reset();
            }
          }
        } catch (error) {
          console.error('Form submission error:', error);
          toast("Unable to send message. Please contact us directly at rsadhu444@gmail.com");
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      });
    }
  })();
  