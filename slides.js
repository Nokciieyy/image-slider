images = ["https://wl-brightside.cf.tsp.li/resize/728x/jpg/0c8/17d/9ff679560b9cc32d81c1bfae8e.jpg",
    "https://hollywoodlife.com/wp-content/uploads/2022/11/glorilla-5-things-embed1.jpg",
    "https://i8.amplience.net/i/naras/Cardi-B-2025-GRAMMYs.jpg",
    "https://ichef.bbci.co.uk/ace/standard/2560/cpsprodpb/5b5a/live/12520e10-af4f-11f0-8da8-177c6b913c3a.jpg",
    "https://cdn.britannica.com/39/244139-050-58B2A993/Billie-Eilish-performs-2020-Los-Angeles-California.jpg",
    "https://1077thebounce.com/uploads/2023/10/GettyImages-1715770041.jpg?format=webp&optimize=high&precrop=1%3A1%2Csmart"
];

let index = 0;


function Go(){
    index = (index + 1)%images.length;

    document.getElementById("slides").src = images[index];


}

setInterval(Go, 1500);

