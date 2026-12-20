"use client";
import { StoreProvider } from "@/lib/store";
import { Lab } from "@/lab/Lab";
import { About, Checkout, Contact, Gyms, Home, Mine, NotFound, OrderPage, ProductionSheet, Service, Team } from "./Pages";
import { Crumbs, Listing, ProductPage } from "./Shop";
import { Shell } from "./Shell";
import { PlatformProvider, useT, type Platform } from "./platform";
import { labText } from "./labText";
import type { Route } from "@/lib/routes";

function LabPage() {
  const { t, l, nl } = useT(), T = labText[l];
  return <><div className="labtop"><div className="wrap"><Crumbs items={[{ label: t.lab }]} /><h1>{T.h1}</h1><p>{T.intro}</p></div></div><Lab />
    <section className="wrap sec cols3"><div><h2>{nl ? "Wat kun je aanpassen?" : "What can you change?"}</h2><p>{nl ? "Bovenkant, duim, handpalm, pols, manchet, bies, stiksels, binnenvoering en veters of klittenband. Elk onderdeel krijgt zijn eigen kleur, en de leren delen ook een matte, glanzende of metallic afwerking." : "Top, thumb, palm, wrist, cuff, piping, stitching, lining and laces or velcro. Every part gets its own colour, and the leather parts also a matte, glossy or metallic finish."}</p></div>
      <div><h2>{nl ? "Naam, vlag en clublogo" : "Name, flag and club logo"}</h2><p>{nl ? "Zet je naam of initialen op de pols, je vlag op de duim en je clublogo op de hand. We controleren de resolutie voordat je bestelt." : "Put your name or initials on the wrist, your flag on the thumb and your club logo on the hand. We check the resolution before you order."}</p></div>
      <div><h2>{nl ? "Van ontwerp naar productie" : "From design to production"}</h2><p>{nl ? "Bij je bestelling hoort een productiebon met kleurcodes, materialen en de positie van elk logo. Custom gepersonaliseerde bokshandschoenen hebben een langere levertijd dan standaardmodellen." : "Your order comes with a production sheet listing colour codes, materials and the position of every logo. Custom boxing gloves take longer to deliver than standard models."}</p></div></section></>;
}
function View({ r }: { r: Route }) {
  switch (r.k) {
    case "home": return <Home />;
    case "col": return <Listing id={r.id} />;
    case "product": return <ProductPage id={r.id} v={r.v} />;
    case "order": return <OrderPage id={r.id} />;
    case "sheet": return <ProductionSheet id={r.id} />;
    case "page": return { lab: <LabPage />, about: <About />, gyms: <Gyms />, team: <Team />, contact: <Contact />, service: <Service />, checkout: <Checkout />, mine: <Mine /> }[r.id];
    default: return <NotFound />;
  }
}
export const App = ({ platform }: { platform: Platform }) => <PlatformProvider value={platform}><StoreProvider><Shell><View r={platform.route} /></Shell></StoreProvider></PlatformProvider>;
