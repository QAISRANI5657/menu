/** Verified Unsplash URLs (tested — avoid removed/invalid photo IDs). */
export function unsplash(photoId: string, width = 800): string {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

export const images = {
  hero: unsplash("1552566626-52f8b828add9", 1920),
  about: unsplash("1559339352-11d035aa65de", 800),
  chef: unsplash("1577219491135-ce391730fb2c", 800),

  menu: {
    octopus: unsplash("1559847844-5315695dadae", 600),
    burrata: unsplash("1540189549336-e6e99c3679fe", 600),
    calamari: unsplash("1599487488170-d11ec9c172f0", 600),
    salmon: unsplash("1544947950-fa07a98d237f", 600),
    arancini: unsplash("1476124369491-e7addf5db371", 600),
    ribeye: unsplash("1546833999-b9f581a1996d", 600),
    seaBass: unsplash("1544947950-fa07a98d237f", 600),
    lamb: unsplash("1603360946369-dc9bb6258143", 600),
    risotto: unsplash("1476124369491-e7addf5db371", 600),
    chicken: unsplash("1555939594-58d7cb561ad1", 600),
    burger: unsplash("1568901346375-23c9450c58cd", 600),
    mushroomBurger: unsplash("1550547660-d9450f859349", 600),
    chickenSandwich: unsplash("1550547660-d9450f859349", 600),
    plantBurger: unsplash("1551782450-a2132b4ba21d", 600),
    lavaCake: unsplash("1624353365286-3f8d62daad51", 600),
    cheesecake: unsplash("1533134242443-d4fd215305ad", 600),
    fruitTart: unsplash("1464305795204-6f5bbfc7fb81", 600),
    affogato: unsplash("1559496417-e7f25cb247f3", 600),
    oldFashioned: unsplash("1470337458703-46ad1756a187", 600),
    spritz: unsplash("1514362545857-3bc16c4c7d1b", 600),
    beer: unsplash("1608270586620-248524c67de9", 600),
    wine: unsplash("1510812431401-41d2bd2722f3", 600),
    coldBrew: unsplash("1461023058943-07fcbe16d735", 600),
  },

  featured: {
    tomahawk: unsplash("1600891964092-4316c288032e", 800),
    lobster: unsplash("1563379091339-03b21ab4a4f8", 800),
    pasta: unsplash("1551183053-bf91a1d81141", 800),
    pizza: unsplash("1574071318508-1cdbab80d002", 800),
  },

  gallery: {
    dining: unsplash("1517248135467-4c7edcad34c4", 800),
    steak: unsplash("1544025162-d76694265947", 800),
    pizza: unsplash("1565299624946-b28f40a0ae38", 800),
    chef: unsplash("1551218808-94e220e084d2", 800),
    kitchen: unsplash("1559339352-11d035aa65de", 800),
    brunch: unsplash("1504674900247-0877df9cc836", 800),
    bar: unsplash("1517248135467-4c7edcad34c4", 800),
    friends: unsplash("1555396273-367ea4eb4db5", 800),
  },
} as const;
