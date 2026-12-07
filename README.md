# COMP 3612 (Fall 2026)

> Assignment #3: Node API

---

## Overview
This repository contains the code for a painting gallery API. Built with Node and Express to streamline development and manage traffic. The data is returned in a JSON format.

![Node.js 22.12.0](https://img.shields.io/badge/Node.js-22.12.0-97ca00) ![Express 4.21.1](https://img.shields.io/badge/Express-4.21.1-007ec6) ![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-2563EB) ![Bun 1.3.14](https://img.shields.io/badge/Bun-1.3.14-9333EA?logo=bun&logoColor=white) ![Postman](https://img.shields.io/badge/Postman-FF6C37?logo=postman&logoColor=white)

## Examples

**Request** : 
```bash 
/api/galleries/italy 
```
**Response**:
```bash
[
    {
        "GalleryID": 81,
        "GalleryName": "Brera Art Gallery",
        "GalleryNativeName": "Pinacoteca di Brera",
        "GalleryCity": "Milan",
        "GalleryAddress": "Via Brera, 28, 20121",
        "GalleryCountry": "Italy",
        "Latitude": 45.471944,
        "Longitude": 9.188056,
        "GalleryWebSite": "http://www.brera.beniculturali.it/",
        "FlickrPlaceID": "49Gidk1WU7JxrFY",
        "YahooWoeID": 718345,
        "GooglePlaceID": "ChIJH05-WBHuhkcRNjexLI56Nhs"
    },
    {
        "GalleryID": 38,
        "GalleryName": "Sistine Chapel",
        "GalleryNativeName": "Sistine Chapel",
        "GalleryCity": "Rome",
        "GalleryAddress": "00120, Vatican City",
        "GalleryCountry": "Italy",
        "Latitude": 41.903056,
        "Longitude": 12.454444,
        "GalleryWebSite": "http://mv.vatican.va/",
        "FlickrPlaceID": "xfftaFtTUb6gXRUjTg",
        "YahooWoeID": 23424986,
        "GooglePlaceID": "ChIJ268jxWVgLxMRIj61f4fIFqs"
    },
    {
        "GalleryID": 4,
        "GalleryName": "Uffizi Museum",
        "GalleryNativeName": "Galleria degli Uffizi",
        "GalleryCity": "Florence",
        "GalleryAddress": "Piazzale degli Uffizi, 6, 50122",
        "GalleryCountry": "Italy",
        "Latitude": 43.76863888,
        "Longitude": 11.25521,
        "GalleryWebSite": "http://www.polomuseale.firenze.it/en/musei/?m=uffizi",
        "FlickrPlaceID": "GKD_20BTUrvaoc1jyA",
        "YahooWoeID": 20150278,
        "GooglePlaceID": "ChIJgZDFjQBUKhMRzcTwm8i33s0"
    }
]
```
## Project Files

| File or folder | Description |
| --- | --- |
| [`index.js`](index.js) | Starts the Express server and mounts the API routes. |
| [`routes/`](routes/) | Contains the Express routers for paintings, artists, and galleries. |
| [`utils/readArtists.js`](utils/readArtists.js) | Loads the artist data. |
| [`utils/readGalleries.js`](utils/readGalleries.js) | Loads the gallery data. |
| [`utils/readPaintings.js`](utils/readPaintings.js) | Loads the painting data. |
| [`package.json`](package.json) | Defines project dependencies and scripts. |
| [`bun.lock`](bun.lock) | Records the dependency versions resolved by Bun. |

## Testing Links

- [/api/paintings](https://web-assign3-eight.vercel.app/api/paintings)
- [/api/painting/433](https://web-assign3-eight.vercel.app/api/painting/433)
- [/api/painting/43374534856](https://web-assign3-eight.vercel.app/api/painting/43374534856)
- [/api/painting/gallery/7](https://web-assign3-eight.vercel.app/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://web-assign3-eight.vercel.app/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://web-assign3-eight.vercel.app/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://web-assign3-eight.vercel.app/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://web-assign3-eight.vercel.app/api/painting/year/1850/1900)
- [/api/painting/year/2200/2400](https://web-assign3-eight.vercel.app/api/painting/year/2200/2400)
- [/api/painting/title/self](https://web-assign3-eight.vercel.app/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://web-assign3-eight.vercel.app/api/painting/title/dfjkghdfkgh)
- [/api/painting/color/NAPA](https://web-assign3-eight.vercel.app/api/painting/color/NAPA)
- [/api/painting/color/coffee%20bean](https://web-assign3-eight.vercel.app/api/painting/color/coffee%20bean)
- [/api/painting/color/kcvhvxchbkcj](https://web-assign3-eight.vercel.app/api/painting/color/kcvhvxchbkcj)
- [/api/artists](https://web-assign3-eight.vercel.app/api/artists)
- [/api/artists/Netherlands](https://web-assign3-eight.vercel.app/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://web-assign3-eight.vercel.app/api/artists/sdfjjsdf)
- [/api/galleries](https://web-assign3-eight.vercel.app/api/galleries)
- [/api/galleries/france](https://web-assign3-eight.vercel.app/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://web-assign3-eight.vercel.app/api/galleries/kcvhvxchbkcj)
