// Unit 5: Load portfolio details from the student.json file.
document.getElementById("year").textContent = new Date().getFullYear();

fetch("student.json")
  .then((response) => {
    if (!response.ok) throw new Error("Could not load student.json");
    return response.json();
  })
  .then((student) => {
    document.title = `My Portfolio | ${student.name}`;
    document.getElementById("brand-name").textContent = student.name;
    document.getElementById("hero-name").textContent = student.name;
    document.getElementById("footer-name").textContent = student.name;
    document.getElementById("intro").textContent = student.intro;
    document.getElementById("about-text").textContent = student.about;

    const emailText = document.getElementById("email-text");
    const emailLink = document.getElementById("email-link");
    emailText.textContent = `Email: ${student.email}`;
    emailLink.href = `mailto:${student.email}`;

    const educationList = document.getElementById("education-list");
    educationList.replaceChildren();
    student.education.forEach((item) => {
      const article = document.createElement("article");
      article.className = "card";
      const heading = document.createElement("h3");
      heading.textContent = item.course;
      const college = document.createElement("p");
      college.textContent = item.institution;
      const period = document.createElement("p");
      period.textContent = item.period;
      article.append(heading, college, period);
      educationList.append(article);
    });

    const skillsList = document.getElementById("skills-list");
    skillsList.replaceChildren();
    student.skills.forEach((skill) => {
      const article = document.createElement("article");
      article.className = "card";
      const heading = document.createElement("h3");
      heading.textContent = skill;
      article.append(heading);
      skillsList.append(article);
    });
  })
  .catch((error) => {
    console.error(error);
    document.getElementById("about-text").textContent =
      "Sample portfolio content is shown. Run this page using a local web server and check student.json to load your details.";
  });
