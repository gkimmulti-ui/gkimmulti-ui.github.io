const paths={
globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19"/>',
down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',book:'<path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4.7L5 21Z"/>',
arrow:'<path stroke-width="2.3" d="M12 20V4m-7 7 7-7 7 7"/>',
snow:'<path d="M12 1v22M2.47 6.5l19.06 11M2.47 17.5l19.06-11M9 3l3 3 3-3M9 21l3-3 3 3M2.5 10.2l4-1.1-1.1-4m13.2 13.8-1.1-4 4-1.1M2.5 13.8l4 1.1-1.1 4M18.6 5.1l-1.1 4 4 1.1"/>',
spark:'<path fill="currentColor" stroke="none" d="M10 3C9 9.6 7.4 11.6.7 13c6.7 1.5 8.2 3.4 9.3 10.5C11.5 16.4 13 14.6 19.5 13 13 11.5 11.4 9.7 10 3M19 .1Q18.5 4.8 14 5.4q4.4.9 5 5.5.65-4.55 5-5.5Q19.7 4.8 19 .1M20 16q-.5 3-3.2 3.6Q19.5 20 20 23q.6-3 3.3-3.4Q20.5 19 20 16"/>',
coffee:'<path d="M3 9h14v6a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6Zm14 1h2a3 3 0 0 1 0 6h-2M6 2v3m4-3v3m4-3v3"/>',
star:'<path d="m12 2 3 6.6 7 1-5.3 5.2 1.5 7-6.2-3.6-6.2 3.6 1.5-7L2 9.6l7-1Z"/>',
refresh:'<path d="M3 11a9 9 0 0 1 15.6-5L21 9m0-6v6h-6M21 13a9 9 0 0 1-15.6 5L3 15m0 6v-6h6"/>',
sun:'<circle cx="12" cy="12" r="4.7"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
dawn:'<path d="M6 16a6 6 0 0 1 12 0m-16 0h20M5 20h14M12 7V3m-7 7L3 8m16 2 2-2"/>',
moon:'<path d="M21 13A9.2 9.2 0 1 1 11 3a8 8 0 0 0 10 10Z"/>',
bars:'<path d="M3 5h18M3 12h18M3 19h18"/>',
leaf:'<path d="M3 20 17 7M6 17C-1 4 15 7 21 2c0 13-4 21-15 15Z"/>',
flower:'<path d="M9 6a3 3 0 1 1 6 0 3.4 3.4 0 1 1 4 6 3.4 3.4 0 1 1-4 6 3 3 0 1 1-6 0 3.4 3.4 0 1 1-4-6 3.4 3.4 0 1 1 4-6Z"/><circle cx="12" cy="12" r="2"/>',
}
export const ic=(k,n=18,c='currentColor')=>`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">${paths[k]}</svg>`
