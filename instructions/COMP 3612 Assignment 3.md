1

# COMP 3612 Assignment #3

Due Wed December 9
th
at midnight
Version 1, Nov 21

Overview
This assignment provides you with an opportunity to create an API in Node. The assignment APIs will
also allow you to make use of the different JavaScript array functions.

Files
You have been provided with three data (JSON) files (one for artists, one for galleries, one for paintings).

Grading
The grade for this assignment will be broken down as follows:

Programming Design and Documentation 15%
Hosting + Correct readme 10%
Functionality (follows requirements) 75%

Recommended Workflow
I recommend you approach this assignment in the following order:

1. Complete the Node Lab (lab13a)
2. Set up github repo for your source code.
3. Implement the artists APIs
4. Implement the galleries APIs.
5. Implement the paintings APIs.
6. Set up the hosting.
7. Test the APIs after hosting by constructing readme file in your github repo with the expected
example API request links (see page 4).
8. Send me an email with the required info (see page 2).

---

2

Submitting and Hosting
You will be using Node in this assignment. This will mean your assignment will need to reside on a
working host server. Static hosts used in the first assignment will not work for this one.

For this assignment, I would recommend using free hosting option on either render.com or vercel.com
(over the past 12 months, many students have told me using render was quite straightforward; on the
other hand, getting vercel hosting experience is a nice thing to put in your resume). Do note that these
free projects go to sleep after a set period of inactivity, so be aware that the first request of a slept
hosted node application will take some time to awaken.

It is possible that there are other node hosting options which are superior to these options. Feel free to
use whatever hosting environment you like.

The hosting should be arranged and tested a few days before the assignment is completed!!!

When your hosting is working and the assignment is ready to be marked, then send me an email with
the following information:

• The URL of the github repo so that I can mark the source code. If your repo is private, then
add me as a collaborator.
• In the readme.md file for your repo, provide a link to each of the APIs so I can test them
(see details below).

---

3

GitHub Readme
Remember that potential employers will look at your github repos and will want to see best practices.
That is, think of your github repo readme files as if they were part of your resume/portfolio. Here are
some excellent sample github readmes from a different class, but still demonstrates the level of detail
that you may want to emulate.

---

4

API Functionality

You must create the following APIs with the specified routes and functionality.

/api/paintings Returns JSON for all paintings

/api/painting/id Returns JSON for the single painting whose id
matches the provided id.

/api/painting/gallery/id Returns JSON for the paintings whose gallery id
matches the provided gallery id.

/api/painting/artist/id Returns JSON for the paintings whose artist id
matches the provided artist id.

/api/painting/year/min/max Returns all paintings whose yearOfWork field is
between the two supplied values.

/api/painting/title/text Returns JSON for the paintings whose title contains
(somewhere) the provided text. This search should
be case insensitive.

/api/painting/color/name Returns JSON for the paintings that have a color that
matches the provided hex value. Each painting has a
dominantColors array with the six most common
colors in the painting; each of these color values
comes with a property named name that contains
the name for that color. This should be case
insensitive.

/api/artists Returns JSON for all artists

/api/artists/country Returns JSON for all artists from the specified
country. This should be case insensitive.

/api/galleries Returns JSON for all galleries

/api/galleries/country Returns JSON for all galleries from the specified
country. This should be case insensitive.

For each of the requests that take parameters, your API needs to handle a Not Found condition. For
instance, if an id doesn’t exist, return a JSON message that indicates the requested request did not
return any data.

---

5

Example API Requests
In the readme.md file for your assignment repo, you MUST supply the following list of links that allow
me to test each of your APIs. Please add the following test links in this file:

/api/paintings

/api/painting/433

/api/painting/43374534856

/api/painting/gallery/7

/api/painting/gallery/43374534856

/api/painting/artist/106

/api/painting/artist/43374534856

/api/painting/year/1850/1900

/api/painting/year/2200/2400

/api/painting/title/self

/api/painting/title/dfjkghdfkgh

/api/painting/color/NAPA

/api/painting/color/coffee%20bean

/api/painting/color/kcvhvxchbkcj

/api/artists

/api/artists/Netherlands

/api/artists/sdfjjsdf

/api/galleries

/api/galleries/france

/api/galleries/kcvhvxchbkcj

Note: you will need to preface the above URLs with the URL of your host. For instance, if your hosting
URL is https:/smashing-squirrels.glitch.me, then the URL for the second test link would be
https:/smashing-squirrels.glitch.me/api/paintings/433