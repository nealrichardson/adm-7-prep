# Test prep tool for the CHCCS ADM 7 exam

Chapel Hill-Carrboro City Schools has a regime of tests to allow students to accelerate their math coursework by "demonstrating mastery" of the grade level they would be skipping. This is a set of tests that cover a large set of North Carolina education standards. 

We want to build a web app that helps 6th graders study for the ADM exam that covers Advanced Math 7, so that they can go to Math 1, which they would otherwise have to wait until 8th grade for. It should be fun and gamified, but with serious education. The math teachers are bizarrely not allowed to help the kids prepare for this test, so we are on our own. This is our study prep tool.

## Desired features

* Each of the standards named below should have a unit of lessons, and some practice problems.
* If the student using the app gets an answer wrong, it should show the correct answer and explain why
* After each lesson, there should be a quiz section that randomly samples practice problems from all standards that have been covered.
* It should be possible to go back and revisit any lesson, even if you have previously taken it
* It should determine whether you are ready for the next lesson and advance you automatically, or whether you need more practice problems before moving on.
* Streak, to motivate consistent play, like duolingo or brilliant or any of the other popular learning apps.

## Architecture

The ideal architecture for this app is a static HTML/JS/CSS application such that it could be deployed to GitHub Pages. For tracking state, use localStorage in the browser. You can keep as rich of a memory in localStorage as is feasible, but also surface a single number, perhaps indicating which of the standards/lessons you have progressed to, so that someone can jump in at any point (if they happen to be on a different browser, or lose their localStorage).

## Practice problems

Each topic should have a series of practice problems and answers. Generate 20 for each topic and include them in the project source. Some may require visuals like graphs--generate them

See "ADM standards" below for the topics to cover. Each one has a `NC.` code that labels it. There are also some PDFs in the `resources` directory with example test questions; there are tables at the end of the documents that map questions to the `NC.` codes. You can also review these websites, if they are available to you, for more resources:

* https://www.ixl.com/standards/north-carolina/math/grade-7
* https://www.ixl.com/standards/north-carolina/math/grade-8


# ADM standards

These are the North Carolina education standards that have to be covered: 

## **CHCCS Advanced Math 7**

### **Grade 7 Mathematics standards not included in Advanced Math 6** 

**Expressions and Equations**

NC.7.EE.1 Apply properties of operations to add, subtract, expand, and factor linear expressions.  
NC.7.EE.2 Understand that equivalent expressions can reveal real-world and mathematical relationships and interpret the meaning of the parts of expressions in context.  
NC.7.EE.3 Solve multi-step real-world and mathematical problems using numerical and algebraic expressions with rational numbers.  
NC.7.EE.4 Use variables to represent quantities and construct equations and inequalities to solve real-world and mathematical problems, including graphing solutions and interpreting results.

**Geometry**

NC.7.G.1 Solve problems involving scale drawings of geometric figures using scale factors.  
NC.7.G.2 Understand the characteristics of angles and side lengths that create unique triangles, more than one triangle, or no triangle.  
NC.7.G.5 Use relationships among supplementary, complementary, vertical, and adjacent angles to write and solve equations.  
NC.7.G.6 Solve real-world and mathematical problems involving area, surface area, and volume of two- and three-dimensional objects.

**Statistics and Probability**

NC.7.SP.1 Use random sampling to draw inferences about a population.  
NC.7.SP.2 Generate multiple random samples to gauge variation in estimates or predictions.  
NC.7.SP.3 Use measures of center and variability to compare two populations.  
NC.7.SP.4 Use measures of center and variability from random samples to draw comparative inferences.  
NC.7.SP.5 Understand probability as a number between 0 and 1 describing likelihood.  
NC.7.SP.6 Use experimental probability to predict relative frequency.  
NC.7.SP.7 Develop probability models and use them to find probabilities of events.  
NC.7.SP.8 Determine probabilities of compound events using lists, tables, tree diagrams, and simulations.

### **Grade 8 Standards Included in CHCCS Advanced Math 7**

#### **The Number System**

NC.8.NS.1 Understand that irrational numbers have non-terminating, non-repeating decimal expansions.  
NC.8.NS.2 Approximate irrational numbers and compare their size using rational approximations.

#### **Expressions and Equations**

NC.8.EE.1 Apply properties of integer exponents to generate equivalent numerical expressions.  
NC.8.EE.2 Use square root and cube root symbols to represent and solve equations involving perfect squares and cubes.  
NC.8.EE.3 Use numbers expressed in scientific notation to estimate large and small quantities.  
NC.8.EE.4 Perform operations with numbers expressed in scientific notation.  
NC.8.EE.7 Solve linear equations and inequalities in one variable.  
NC.8.EE.8 Solve systems of linear equations graphically and interpret solutions.

#### **Functions**

NC.8.F.1 Define a function as a rule assigning exactly one output to each input.  
NC.8.F.2 Compare properties of two linear functions represented in different ways.  
NC.8.F.3 Identify linear functions from tables, equations, and graphs.  
NC.8.F.4 Construct and interpret linear functions to model relationships between quantities.  
NC.8.F.5 Analyze qualitative features of functional relationships.

#### **Geometry**

NC.8.G.2 Use transformations to define congruence.  
NC.8.G.3 Describe the effect of transformations and dilations on two-dimensional figures.  
NC.8.G.4 Use transformations to define similarity.  
NC.8.G.6 Explain the Pythagorean Theorem and its converse.  
NC.8.G.7 Apply the Pythagorean Theorem to solve real-world and mathematical problems.  
NC.8.G.8 Use the Pythagorean Theorem to find distances in the coordinate plane.  
NC.8.G.9 Solve problems involving volume of cylinders, cones, and spheres.

#### **Statistics and Probability**

NC.8.SP.1 Construct and interpret scatter plots to investigate patterns of association.  
NC.8.SP.2 Model relationships in bivariate data and assess model fit.  
NC.8.SP.3 Use linear models to interpret slope and intercept in context.  
NC.8.SP.4 Analyze associations in bivariate categorical data using two-way tables.

[Source](https://docs.google.com/document/d/1YzO9c-0gDd44RASf4pNcBXEt7PHGikvqDenhj74breQ/edit?tab=t.b3i32jxrjniw#heading=h.v2650ueczt7w)