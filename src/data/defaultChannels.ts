import { Channel, ChannelCategory } from '../types';

export const RAW_NOTEPAD_DEFAULT = `TV9 TELUGU:https://dyjmyiv3bp2ez.cloudfront.net/pub-iotv9telcmjhcs/liveabr/playlist.m3u8
NTV NEWS:https://mumbai-edge.smartplaytv.in/NTVTelugu/index.m3u8
V6 NEWS:https://mumbai-edge.smartplaytv.in/V6News/index.m3u8
ETV AP:https://dydgqt7gwzwgp.cloudfront.net/v1/fbb2721f72d04c66a545fee9ca8c728c/airtFED4D.m3u8
TV5 NEWS:https://mumbai-edge.smartplaytv.in/TV5Telugu/index.m3u8
SAKSHI TV:https://yuppmedtaorire.akamaized.net/v1/master/a0d007312bfd99c47f76b77ae26b1ccdaae76cb1/sakshi_nim_https/240122/sakshi/playlist.m3u8
ABN ANDHRA JYOTHI:https://mumbai-edge.smartplaytv.in/ABNAJ/index.m3u8
10TV NEWS:https://mumbai-edge.smartplaytv.in/10TV/index.m3u8
ZEE TELUGU NEWS:https://dknttpxmr0dwf.cloudfront.net/index_57.m3u8
SWATANTRA TV:https://mumbai-edge.smartplaytv.in/SwatantraTV/index.m3u8
BRK NEWS:https://mumbai-edge.smartplaytv.in/BRKNEWS/index.m3u8
99TV:https://www.youtube.com/watch?v=4AzR_uMuZfw
HMTV:https://mumbai-edge.smartplaytv.in/HMTV/index.m3u8
T NEWS:https://mumbai-edge.smartplaytv.in/TNews/index.m3u8
I_NEWS:https://cdn.pishow.tv/ott/live/411/master.m3u8
SATYA INFOCUS TELUGU:https://www.youtube.com/watch?v=L1LP9UbF188
CHANAKYA NEWS TELUGU:https://www.youtube.com/watch?v=IBXrCrdBs0w
MEDIA TODAY TELUGU:https://www.youtube.com/watch?v=oZ2UHalUfxM
JAI BHEEM TV:https://www.youtube.com/watch?v=-mV6ZqAP87A
KTV NEWS:https://www.youtube.com/watch?v=Kucdpv1dHaY
ETV LIFE:https://d2dgecfolnmfcv.cloudfront.net/v1/master/9d43eacaed199f8d5883927e7aef514a8a08e108/ETV_LIFE_H264-5_cloud_in/index.m3u8

CVR NEWS:https://www.youtube.com/watch?v=SChm4DyivOU
CVR HEALTH:https://www.youtube.com/watch?v=GgQQEGY3Vp8
CVR OM SPIRITUAL:https://www.youtube.com/watch?v=QR4NvHwwSUM
TCN NEWS:https://www.youtube.com/watch?v=uM7PHpgxK1Q
PRIME9 NEWS:https://mumt01.tangotv.in/O5aw8Zn3PRIME9NEWS/index.m3u8
METRO TV:https://mercury.streambridge.link:8042/telugu/metrotv/index.m3u8
MAHAA NEWS:https://mumt07.tangotv.in/zHjX9OFlMAHAANEWS/index.m3u8
MAHAA MAX:https://mumbai-edge.smartplaytv.in/MahaMax/index.m3u8
TOLLY TV:https://streams2.sofast.tv/ptnr-khabriya/title-TOLLY-TV-TEL_Khabriya/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/9bb55dff-7a74-43aa-bcf7-ea537e8b9e92/manifest.m3u8
STUDIO YUVA:https://mumt01.tangotv.in/O5aw8Zn3STUDIOYUVA/index.m3u8
VANITHA TV:https://mumt01.tangotv.in/O5aw8Zn3VANITHA/index.m3u8
EXPRESS TV:https://www.youtube.com/watch?v=yVn-GtS2gqQ
NAAPTOL TELUGU:https://www.youtube.com/watch?v=8YskrKP96mE
VISSA TV:https://mumt07.tangotv.in/zHjX9OFlVISSATV/index.m3u8
AP PRIME TV:https://www.youtube.com/watch?v=II_m28Bm-iM

MANA TV AP:https://www.youtube.com/watch?v=fFsBdBE6UJg
T-SAT VIDYA:https://www.youtube.com/watch?v=fFsBdBE6UJg
T-SAT NIPUNA:https://www.youtube.com/watch?v=2f6fbE0lOj0
T-SAT NETWORK:https://www.youtube.com/watch?v=ze8a2CBDVeI
DD SAPTAGIRI EDUCATION:https://d2lk5u59tns74c.cloudfront.net/out/v1/26e915d6d12b4a06822c5e33c088ed56/index.m3u8
DD YADAGIRI EDUCATION:https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/c89fa6d6f5864ac29670d6f91cb7e32a/index.m3u8
PM EVIDYA TELUGU:https://www.youtube.com/watch?v=fFsBdBE6UJg
BRAOU EDUCATION:https://www.youtube.com/watch?v=MKheuDzvQsc

BHAKTHI TV:https://cdn.pishow.tv/ott/live/397/master.m3u8
HARE KRSNA TV:https://www.youtube.com/watch?v=SXALgikY3NM
HINDHUDHARMAM TV:https://www.youtube.com/watch?v=YLH3baLUvvU
SVBC TTD:https://player.mslivestream.net/telugu/5d076e5c3d34cb8bb08e54a4bb7e223e.sdp/playlist.m3u8
SANATHAN TV:https://www.youtube.com/watch?v=Ogt93GGAfN8
KTV BHAKTHI:https://www.youtube.com/watch?v=SXALgikY3NM
JOGULAMBA TV:https://www.youtube.com/watch?v=xQ7tOaPeww0
SUBHAVAARTHA:https://www.youtube.com/watch?v=dSxZ9zayVOc
AASTHA TELUGU:https://aasthaott.akamaized.net/110923/smil:aasthatelugu.smil/playlist.m3u8
PMC TV:https://mumbai-edge.smartplaytv.in/PMC/index.m3u8
YUPP VEDA:https://yuppnimresmum.akamaized.net/28072023/smil:yupptvveda1.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b

SITI CINEMA:https://www.youtube.com/watch?v=DNdWH0sjOnI
HATHWAY MOVIES:https://www.youtube.com/watch?v=hFtD04G1h-g
K TV:https://www.youtube.com/watch?v=Kucdpv1dHaY
KTV OLD MOVIES:https://www.youtube.com/watch?v=uzx5ObaAr98
TOLLYWOOD TV:https://streams2.sofast.tv/ptnr-khabriya/title-TOLLY-TV-TEL_Khabriya/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/9bb55dff-7a74-43aa-bcf7-ea537e8b9e92/manifest.m3u8
TOLLYWOOD PLUS:https://www.youtube.com/watch?v=k8dsD9y_m4E
SUPERFINE FILMS TELUGU:https://www.youtube.com/watch?v=ymO9x3Y-vGw
ETV CINEMA:https://d1z9okhs5q5o80.cloudfront.net/e8903f8e970841deb594cc7c7f11bc8a/etv6N316.m3u8
LOCAL TALKIES:https://www.youtube.com/watch?v=B2tTOjsan-E
CLASSIC MOVIES:https://www.youtube.com/watch?v=uzx5ObaAr98
TELUGU ONE:https://teluguone-yupptv.vgcdn.net/v1/019be9e3f04d1ea55784338b5c3e89/019be9e4474415fc60e93459e1e808/teluguone_2500k.m3u8
ETV TELUGU:https://d1qkhu31k9gfli.cloudfront.net/v1/a801314f85894ba289029d23aae579a7/airt16KSW.m3u8
MANGO TV:https://www.youtube.com/watch?v=NBQWhLwCv5Y
STUDIO ONE PLUS:https://mumt04.tangotv.in/m18aqlK4STUDIOONEPLUS/index.m3u8
TANA TV:https://www.youtube.com/watch?v=JpNdYC9cAPA
IDREAM MOVIES:https://www.youtube.com/watch?v=PVOwSwVFuBc
SHALIMAR CINEMA:https://www.youtube.com/watch?v=3iHHGOok76s

ADITYA MUSIC:https://www.youtube.com/live/s4zM_iSE6J0?si=hKIA8IzIkHBBWADM
GEMINI MUSIC:https://www.youtube.com/live/s4zM_iSE6J0?si=hKIA8IzIkHBBWADM
SUN MUSIC:https://www.youtube.com/watch?v=t7G5plbq6oo
KTV MUSIC:https://www.youtube.com/watch?v=kqxULxrV_uE
ETV BEATS:https://cc-szivnms4rlah6.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-szivnms4rlah6/WWBI/Amagi/ETV_Music_IN/playlist.m3u8
ETV PLUS:https://d1qqzrxc7kpb0u.cloudfront.net/v1/50e3ae620bd6496cb3ac4294c877c36a/airtTA6RA.m3u8
KTV COMEDY:https://cc-wie8j8y69d2uy.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-wie8j8y69d2uy/WWBI/Amagi/ETV_Comedy_IN/playlist.m3u8
RAJ MUSIC:https://cdn.pishow.tv/ott/live/1213/master.m3u8
ETV JOSH:https://cc-uyh1ow5zouoio.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-uyh1ow5zouoio/WWBI/Amagi/ETV_Josh_IN/playlist.m3u8
SARIGAMA:https://www.youtube.com/live/LukX1uZ_u_k?si=6d4kjkttmnou2NGl
MAA PAATA:https://www.youtube.com/live/7xblQ-j3u_c?si=I-mo53RtML6mAjxh
LAHARI MUSIC:https://www.youtube.com/watch?v=kqxULxrV_uE

WOW KIDZ TELUGU:https://yuppparoriglin.akamaized.net/181224/smil:wowkidztelgu.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b
TELEMAX TELUGU:https://www.youtube.com/watch?v=YsqCtfCjhO8
2 TELUGU:https://www.youtube.com/watch?v=x2YwklAQqLA`;

export interface ChannelMetaInfo {
  category: Exclude<ChannelCategory, 'All' | 'Favorites'>;
  epg: string;
  logoColor: string;
  label: string;
  logo: string;
  officialWebsite?: string;
  directHlsUrl?: string;
  directYoutubeUrl?: string;
}

// Map known channel logos collected from internet CDNs and official network sources
const CHANNEL_METADATA: Record<string, ChannelMetaInfo> = {
  'tv:9': {
    category: 'News',
    epg: 'TV9 News 9 Live - Special Bulletin',
    logoColor: '#b91c1c',
    label: 'TV9 Telugu',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV9_TELUGU_NEWS/images/LOGO_HD/image.png',
    officialWebsite: 'https://tv9telugu.com/live-tv',
    directHlsUrl: 'https://dyjmyiv3bp2ez.cloudfront.net/pub-iotv9telcmjhcs/liveabr/playlist.m3u8',
  },
  'tv9': {
    category: 'News',
    epg: 'TV9 News 9 Live - Special Bulletin',
    logoColor: '#b91c1c',
    label: 'TV9 Telugu',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV9_TELUGU_NEWS/images/LOGO_HD/image.png',
    officialWebsite: 'https://tv9telugu.com/live-tv',
    directHlsUrl: 'https://dyjmyiv3bp2ez.cloudfront.net/pub-iotv9telcmjhcs/liveabr/playlist.m3u8',
  },
  'tv9 telugu': {
    category: 'News',
    epg: 'TV9 News 9 Live - Special Bulletin',
    logoColor: '#b91c1c',
    label: 'TV9 Telugu',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV9_TELUGU_NEWS/images/LOGO_HD/image.png',
    officialWebsite: 'https://tv9telugu.com/live-tv',
    directHlsUrl: 'https://dyjmyiv3bp2ez.cloudfront.net/pub-iotv9telcmjhcs/liveabr/playlist.m3u8',
  },
  'ntv': {
    category: 'News',
    epg: 'NTV 24x7 Headlines & Debate',
    logoColor: '#c2410c',
    label: 'NTV News',
    logo: 'https://i.imgur.com/WqTIoWS.png',
    officialWebsite: 'https://ntvtelugu.com/live',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/NTVTelugu/index.m3u8',
  },
  'ntv news': {
    category: 'News',
    epg: 'NTV 24x7 Headlines & Debate',
    logoColor: '#c2410c',
    label: 'NTV News',
    logo: 'https://i.imgur.com/WqTIoWS.png',
    officialWebsite: 'https://ntvtelugu.com/live',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/NTVTelugu/index.m3u8',
  },
  'bhakthi tv': {
    category: 'Devotional',
    epg: 'Bhakthi Sandhya Live Darshan & Pravachanam',
    logoColor: '#ea580c',
    label: 'Bhakthi TV',
    logo: 'https://upload.wikimedia.org/wikipedia/en/6/61/Bhakthi_TV_logo.jpg',
    officialWebsite: 'https://www.bhakthitv.in',
    directHlsUrl: 'https://cdn.pishow.tv/ott/live/397/master.m3u8',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=d0dB3kSCMmM',
  },
  'bakthi tv': {
    category: 'Devotional',
    epg: 'Bhakthi Sandhya Live Darshan & Pravachanam',
    logoColor: '#ea580c',
    label: 'Bhakthi TV',
    logo: 'https://upload.wikimedia.org/wikipedia/en/6/61/Bhakthi_TV_logo.jpg',
    officialWebsite: 'https://www.bhakthitv.in',
    directHlsUrl: 'https://cdn.pishow.tv/ott/live/397/master.m3u8',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=d0dB3kSCMmM',
  },
  'bhakthi': {
    category: 'Devotional',
    epg: 'Bhakthi Sandhya Live Darshan & Pravachanam',
    logoColor: '#ea580c',
    label: 'Bhakthi TV',
    logo: 'https://upload.wikimedia.org/wikipedia/en/6/61/Bhakthi_TV_logo.jpg',
    officialWebsite: 'https://www.bhakthitv.in',
    directHlsUrl: 'https://cdn.pishow.tv/ott/live/397/master.m3u8',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=d0dB3kSCMmM',
  },
  'bakthi': {
    category: 'Devotional',
    epg: 'Bhakthi Sandhya Live Darshan & Pravachanam',
    logoColor: '#ea580c',
    label: 'Bhakthi TV',
    logo: 'https://upload.wikimedia.org/wikipedia/en/6/61/Bhakthi_TV_logo.jpg',
    officialWebsite: 'https://www.bhakthitv.in',
    directHlsUrl: 'https://cdn.pishow.tv/ott/live/397/master.m3u8',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=d0dB3kSCMmM',
  },
  'v6': {
    category: 'News',
    epg: 'Teenmaar News & Telangana Varathalu',
    logoColor: '#0369a1',
    label: 'V6 News',
    logo: 'https://dtil.tmsimg.com/assets/s144047_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.v6velugu.com/live-tv',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/V6News/index.m3u8',
  },
  'v6 news': {
    category: 'News',
    epg: 'Teenmaar News & Telangana Varathalu',
    logoColor: '#0369a1',
    label: 'V6 News',
    logo: 'https://dtil.tmsimg.com/assets/s144047_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.v6velugu.com/live-tv',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/V6News/index.m3u8',
  },
  'etv_ap': {
    category: 'News',
    epg: 'ETV Andhra Pradesh Live Bulletin',
    logoColor: '#dc2626',
    label: 'ETV Andhra Pradesh',
    logo: 'https://i.imgur.com/pFNCRnf.png',
    officialWebsite: 'https://www.etvbharat.com/te/!state/andhra-pradesh',
    directHlsUrl: 'https://dydgqt7gwzwgp.cloudfront.net/v1/fbb2721f72d04c66a545fee9ca8c728c/airtFED4D.m3u8',
  },
  'etv ap': {
    category: 'News',
    epg: 'ETV Andhra Pradesh Live Bulletin',
    logoColor: '#dc2626',
    label: 'ETV Andhra Pradesh',
    logo: 'https://i.imgur.com/pFNCRnf.png',
    officialWebsite: 'https://www.etvbharat.com/te/!state/andhra-pradesh',
    directHlsUrl: 'https://dydgqt7gwzwgp.cloudfront.net/v1/fbb2721f72d04c66a545fee9ca8c728c/airtFED4D.m3u8',
  },
  'tv5': {
    category: 'News',
    epg: 'TV5 Big Story & Ground Report',
    logoColor: '#2563eb',
    label: 'TV5 News',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV5_TELUGU/images/LOGO_HD/image.png',
    officialWebsite: 'https://tv5news.in/live-tv',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/TV5Telugu/index.m3u8',
  },
  'tv5 news': {
    category: 'News',
    epg: 'TV5 Big Story & Ground Report',
    logoColor: '#2563eb',
    label: 'TV5 News',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV5_TELUGU/images/LOGO_HD/image.png',
    officialWebsite: 'https://tv5news.in/live-tv',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/TV5Telugu/index.m3u8',
  },
  'sakshi tv': {
    category: 'News',
    epg: 'Sakshi Prime Debate & Updates',
    logoColor: '#7c3aed',
    label: 'Sakshi TV',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SAKSHI_TV/images/LOGO_HD/image.png',
    officialWebsite: 'https://www.sakshi.com/live',
    directHlsUrl: 'https://yuppmedtaorire.akamaized.net/v1/master/a0d007312bfd99c47f76b77ae26b1ccdaae76cb1/sakshi_nim_https/240122/sakshi/playlist.m3u8',
  },
  'sakshi': {
    category: 'News',
    epg: 'Sakshi Prime Debate & Updates',
    logoColor: '#7c3aed',
    label: 'Sakshi TV',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SAKSHI_TV/images/LOGO_HD/image.png',
    officialWebsite: 'https://www.sakshi.com/live',
    directHlsUrl: 'https://yuppmedtaorire.akamaized.net/v1/master/a0d007312bfd99c47f76b77ae26b1ccdaae76cb1/sakshi_nim_https/240122/sakshi/playlist.m3u8',
  },
  'abn': {
    category: 'News',
    epg: 'ABN Andhra Jyothi Live Analysis',
    logoColor: '#e11d48',
    label: 'ABN Andhra Jyothi',
    logo: 'https://dtil.tmsimg.com/assets/s142517_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.andhrajyothy.com/abn-live',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/ABNAJ/index.m3u8',
  },
  'abn andhra jyothi': {
    category: 'News',
    epg: 'ABN Andhra Jyothi Live Analysis',
    logoColor: '#e11d48',
    label: 'ABN Andhra Jyothi',
    logo: 'https://dtil.tmsimg.com/assets/s142517_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.andhrajyothy.com/abn-live',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/ABNAJ/index.m3u8',
  },
  'prime9': {
    category: 'Cable TV',
    epg: 'Prime9 News 24/7 Regional Cable Headlines & Debate',
    logoColor: '#e11d48',
    label: 'Prime9 News',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Prime_9_News.png',
    officialWebsite: 'https://prime9news.com',
    directHlsUrl: 'https://mumt01.tangotv.in/O5aw8Zn3PRIME9NEWS/index.m3u8',
  },
  'prime9 news': {
    category: 'Cable TV',
    epg: 'Prime9 News 24/7 Regional Cable Headlines & Debate',
    logoColor: '#e11d48',
    label: 'Prime9 News',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Prime_9_News.png',
    officialWebsite: 'https://prime9news.com',
    directHlsUrl: 'https://mumt01.tangotv.in/O5aw8Zn3PRIME9NEWS/index.m3u8',
  },
  'etv josh': {
    category: 'Entertainment',
    epg: 'ETV Josh Youth Comedy & Music',
    logoColor: '#059669',
    label: 'ETV Josh',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/ETV_Josh.png',
    directHlsUrl: 'https://cc-uyh1ow5zouoio.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-uyh1ow5zouoio/WWBI/Amagi/ETV_Josh_IN/playlist.m3u8',
  },
  'aditya music': {
    category: 'Music',
    epg: 'Tollywood Non-Stop Chartbusters',
    logoColor: '#db2777',
    label: 'Aditya Music',
    logo: 'https://yt3.googleusercontent.com/ln9XRahq7NmtKgdDM0sA1g210AOyUOTmwVHwjjX3c3fDahjY85LvWUplPfl1WrFaSR-SvG7V8Q=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://www.youtube.com/@adityamusic',
  },
  'zee news': {
    category: 'News',
    epg: 'Zee Telugu News Flash',
    logoColor: '#4f46e5',
    label: 'Zee Telugu News',
    logo: 'https://dtil.tmsimg.com/assets/GNLZZGG0023178R.png?lock=720x540',
    officialWebsite: 'https://zeenews.india.com/telugu/live-tv',
    directHlsUrl: 'https://dknttpxmr0dwf.cloudfront.net/index_57.m3u8',
  },
  'zee telugu news': {
    category: 'News',
    epg: 'Zee Telugu News Flash',
    logoColor: '#4f46e5',
    label: 'Zee Telugu News',
    logo: 'https://dtil.tmsimg.com/assets/GNLZZGG0023178R.png?lock=720x540',
    officialWebsite: 'https://zeenews.india.com/telugu/live-tv',
    directHlsUrl: 'https://dknttpxmr0dwf.cloudfront.net/index_57.m3u8',
  },
  '10tv': {
    category: 'News',
    epg: '10TV Morning Speed News',
    logoColor: '#0d9488',
    label: '10TV News',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_10TV/images/LOGO_HD/image.png',
    officialWebsite: 'https://10tv.in/live/',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/10TV/index.m3u8',
  },
  '10tv news': {
    category: 'News',
    epg: '10TV Morning Speed News',
    logoColor: '#0d9488',
    label: '10TV News',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_10TV/images/LOGO_HD/image.png',
    officialWebsite: 'https://10tv.in/live/',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/10TV/index.m3u8',
  },
  'swatantra tv': {
    category: 'News',
    epg: 'Swatantra TV Live Ground Report',
    logoColor: '#ea580c',
    label: 'Swatantra TV',
    logo: 'https://yt3.googleusercontent.com/gK9JdI-2rM3k1jL5Pq9tq1z9G5xP3m1kQ9-Qk4d_s7E5s4K5m2g8v0s8w5w9d2v9v9=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://www.swatantranews.com/',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/SwatantraTV/index.m3u8',
  },
  'brk news': {
    category: 'News',
    epg: 'BRK News Live 24x7 Broadcast',
    logoColor: '#dc2626',
    label: 'BRK News',
    logo: 'https://i.imgur.com/WqTIoWS.png',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/BRKNEWS/index.m3u8',
  },
  'sarigama': {
    category: 'Music',
    epg: 'Saregama Golden Oldies & Melodies',
    logoColor: '#be185d',
    label: 'Saregama Telugu',
    logo: 'https://yt3.ggpht.com/mG5ub0FWhw4hjEp_ymZXP6RwlvthP1heLzEbNT0tU5_N7EJClEz-OtNP9H_rXEDm6qFaE8Wq0Lo=s500-c-k-c0x00ffffff-no-rj',
  },
  'maa paata': {
    category: 'Music',
    epg: 'Maa Paata Folk & Devotional Tunes',
    logoColor: '#ca8a04',
    label: 'Maa Paata',
    logo: 'https://yt3.ggpht.com/vp8f_F-T8dmVkhoVPP_q8Y9eBcEgKK18cTTY5-pl7ER_yK-_gJB7dFSL3lTg48EtLpfKV7i3Gw=s500-c-k-c0x00ffffff-no-rj',
  },
  'maha bakthi': {
    category: 'Devotional',
    epg: 'Mahaa Bhakthi Nitya Pooja',
    logoColor: '#d97706',
    label: 'Mahaa Bhakthi',
    logo: 'https://yt3.googleusercontent.com/OWECRvCVJh-dXU2MTRZhMRIDvFvcWan0YMoWWfXsM5_WEHobQy2QoHQbGr7AZUXzMOByTMAXbg=s500-c-k-c0x00ffffff-no-rj',
  },
  'hindu dharmam': {
    category: 'Devotional',
    epg: 'Sanatana Dharma Pravachanam & Live Aarti',
    logoColor: '#c2410c',
    label: 'Hindu Dharmam TV',
    logo: 'https://dtil.tmsimg.com/assets/s143131_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
  },
  'hindu dharmam tv': {
    category: 'Devotional',
    epg: 'Sanatana Dharma Pravachanam & Live Aarti',
    logoColor: '#c2410c',
    label: 'Hindu Dharmam TV',
    logo: 'https://dtil.tmsimg.com/assets/s143131_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
  },
  'hindhudharmam tv': {
    category: 'Devotional',
    epg: 'Sanatana Dharma Pravachanam & Live Aarti',
    logoColor: '#c2410c',
    label: 'Hindu Dharmam TV',
    logo: 'https://dtil.tmsimg.com/assets/s143131_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
  },
  'hindhudharmam': {
    category: 'Devotional',
    epg: 'Sanatana Dharma Pravachanam & Live Aarti',
    logoColor: '#c2410c',
    label: 'Hindu Dharmam TV',
    logo: 'https://dtil.tmsimg.com/assets/s143131_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
  },
  'hindhu dharmam': {
    category: 'Devotional',
    epg: 'Sanatana Dharma Pravachanam & Live Aarti',
    logoColor: '#c2410c',
    label: 'Hindu Dharmam TV',
    logo: 'https://dtil.tmsimg.com/assets/s143131_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
  },
  'hindhu dharmam tv': {
    category: 'Devotional',
    epg: 'Sanatana Dharma Pravachanam & Live Aarti',
    logoColor: '#c2410c',
    label: 'Hindu Dharmam TV',
    logo: 'https://dtil.tmsimg.com/assets/s143131_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
  },
  'hindhu darmam': {
    category: 'Devotional',
    epg: 'Sanatana Dharma Pravachanam & Live Aarti',
    logoColor: '#c2410c',
    label: 'Hindu Dharmam TV',
    logo: 'https://dtil.tmsimg.com/assets/s143131_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YLH3baLUvvU',
  },
  'svvbc': {
    category: 'Devotional',
    epg: 'Tirumala SVBC Suprabhatam & Aarti',
    logoColor: '#b45309',
    label: 'SVBC TTD',
    logo: 'https://dtil.tmsimg.com/assets/s143889_ld_h9_ab.png?lock=720x540',
  },
  'srisila tv': {
    category: 'Devotional',
    epg: 'Srisailam Mallikarjuna Swamy Pooja',
    logoColor: '#9a3412',
    label: 'Srisaila TV',
    logo: 'https://yt3.googleusercontent.com/jIXDY9wh_1lc0tBS4HGcr8NjAJnQuK9WrtHKwBgUmQ7u2RWqrSx2yZkOQFhkSj_GYrZZqt4W=s500-c-k-c0x00ffffff-no-rj',
  },
  'om cvr': {
    category: 'Devotional',
    epg: 'Om CVR Spiritual Satsang',
    logoColor: '#b45309',
    label: 'Om CVR Spiritual',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/CVR_OM_Spiritual.png',
  },
  'yuva tv': {
    category: 'Entertainment',
    epg: 'Studio Yuva Special Series',
    logoColor: '#0284c7',
    label: 'Studio Yuva',
    logo: 'https://i.imgur.com/BOhgz2T.png',
  },
  't one': {
    category: 'Entertainment',
    epg: 'TeluguOne Comedy Club',
    logoColor: '#4338ca',
    label: 'Telugu One',
    logo: 'https://dvvlqr1rtlak3.cloudfront.net/TeluguOne/teluguone_logo_resized_400x200.png',
  },
  'maha tv': {
    category: 'News',
    epg: 'Mahaa News Live Studio',
    logoColor: '#047857',
    label: 'Mahaa News',
    logo: 'https://i.imgur.com/buT76vR.png',
  },
  'maha max': {
    category: 'Entertainment',
    epg: 'Mahaa Max Tollywood Masala',
    logoColor: '#be123c',
    label: 'Mahaa Max',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Mahaa_Max.png',
  },
  'tana tv': {
    category: 'Entertainment',
    epg: 'TANA Global Telugu Cultural Show',
    logoColor: '#0369a1',
    label: 'TANA TV',
    logo: 'https://yt3.ggpht.com/Ui9aoaJTFUeF9ADB6PCcg-mwbtKYR68dBu04NECAB0TLLpUm0JN4DrCB6omXt4e8eSXmbl2nog=s500-c-k-c0x00ffffff-no-rj',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=JpNdYC9cAPA',
  },
  'tolly tv': {
    category: 'Cable TV',
    epg: 'Tolly TV 24x7 Non-Stop Telugu Cable Cinema',
    logoColor: '#7c3aed',
    label: 'Tolly TV',
    logo: 'https://d229kpbsb5jevy.cloudfront.net/yuppfast/content/common/channel/logos/aumnrs.png',
    directHlsUrl: 'https://streams2.sofast.tv/ptnr-khabriya/title-TOLLY-TV-TEL_Khabriya/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/9bb55dff-7a74-43aa-bcf7-ea537e8b9e92/manifest.m3u8',
  },
  'vanitha tv': {
    category: 'Cable TV',
    epg: 'Vanitha TV South India Women Cable Channel',
    logoColor: '#db2777',
    label: 'Vanitha TV',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Vanitha_TV.png',
    directHlsUrl: 'https://mumt01.tangotv.in/O5aw8Zn3VANITHA/index.m3u8',
  },
  'i_news': {
    category: 'News',
    epg: 'iNews Live Andhra & Telangana',
    logoColor: '#0891b2',
    label: 'iNews',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/I_News.png',
    directHlsUrl: 'https://cdn.pishow.tv/ott/live/411/master.m3u8',
  },
  'inews': {
    category: 'News',
    epg: 'iNews Live Andhra & Telangana',
    logoColor: '#0891b2',
    label: 'iNews',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/I_News.png',
    directHlsUrl: 'https://cdn.pishow.tv/ott/live/411/master.m3u8',
  },
  'nipuna': {
    category: 'Education',
    epg: 'T-SAT Nipuna Competitive Exam Prep',
    logoColor: '#15803d',
    label: 'T-SAT Nipuna',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
  },
  'studio one': {
    category: 'Entertainment',
    epg: 'Studio One Plus Blockbusters',
    logoColor: '#6366f1',
    label: 'Studio One Plus',
    logo: 'https://i.imgur.com/yOPB7JB.png',
    directHlsUrl: 'https://mumt04.tangotv.in/m18aqlK4STUDIOONEPLUS/index.m3u8',
  },
  'studio one plus': {
    category: 'Entertainment',
    epg: 'Studio One Plus Blockbusters',
    logoColor: '#6366f1',
    label: 'Studio One Plus',
    logo: 'https://i.imgur.com/yOPB7JB.png',
    directHlsUrl: 'https://mumt04.tangotv.in/m18aqlK4STUDIOONEPLUS/index.m3u8',
  },
  'pmc tv': {
    category: 'Devotional',
    epg: 'Pyramid Meditation Channel Live',
    logoColor: '#059669',
    label: 'PMC Telugu',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/PMC_Telugu.png',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/PMC/index.m3u8',
  },
  'pmc': {
    category: 'Devotional',
    epg: 'Pyramid Meditation Channel Live',
    logoColor: '#059669',
    label: 'PMC Telugu',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/PMC_Telugu.png',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/PMC/index.m3u8',
  },
  'yupp veda': {
    category: 'Devotional',
    epg: 'YuppTV Veda Mantra Chants',
    logoColor: '#b45309',
    label: 'Yupp Veda',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_kXlQCvul5XVRV4i_WQkqvECjObH3nF9yYpWtSMG22XwQ=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://www.yupptv.com/channels/yupptv-veda/live',
    directHlsUrl: 'https://yuppnimresmum.akamaized.net/28072023/smil:yupptvveda1.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b',
  },
  'yupptv veda': {
    category: 'Devotional',
    epg: 'YuppTV Veda Mantra Chants',
    logoColor: '#b45309',
    label: 'Yupp Veda',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_kXlQCvul5XVRV4i_WQkqvECjObH3nF9yYpWtSMG22XwQ=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://www.yupptv.com/channels/yupptv-veda/live',
    directHlsUrl: 'https://yuppnimresmum.akamaized.net/28072023/smil:yupptvveda1.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b',
  },
  'yuppbaveda': {
    category: 'Devotional',
    epg: 'YuppTV Veda Mantra Chants',
    logoColor: '#b45309',
    label: 'Yupp Veda',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_kXlQCvul5XVRV4i_WQkqvECjObH3nF9yYpWtSMG22XwQ=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://www.yupptv.com/channels/yupptv-veda/live',
    directHlsUrl: 'https://yuppnimresmum.akamaized.net/28072023/smil:yupptvveda1.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b',
  },
  '99tv': {
    category: 'News',
    epg: '99TV People First Telugu News',
    logoColor: '#dc2626',
    label: '99TV Telugu',
    logo: 'https://i.imgur.com/dZA4gel.png',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=4AzR_uMuZfw',
  },
  'vidya tv': {
    category: 'Education',
    epg: 'T-SAT Vidya School & College Lessons',
    logoColor: '#15803d',
    label: 'T-SAT Vidya',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
  },
  'mango': {
    category: 'Entertainment',
    epg: 'Mango Mobile TV Telugu Specials',
    logoColor: '#ea580c',
    label: 'Mango TV',
    logo: 'https://dvvlqr1rtlak3.cloudfront.net/Mango/MANGOTVLOGO.jpg',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=NBQWhLwCv5Y',
  },
  'etv': {
    category: 'Entertainment',
    epg: 'ETV Telugu Primetime Drama & Shows',
    logoColor: '#dc2626',
    label: 'ETV Telugu',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_ETV_HD/images/LOGO_HD/image.png',
    directHlsUrl: 'https://d1qkhu31k9gfli.cloudfront.net/v1/a801314f85894ba289029d23aae579a7/airt16KSW.m3u8',
  },
  'asta tv': {
    category: 'Devotional',
    epg: 'Aastha Telugu Bhajan & Satsang',
    logoColor: '#d97706',
    label: 'Aastha Telugu',
    logo: 'https://dtil.tmsimg.com/assets/s158136_ld_h15_aa.png?lock=720x540',
    directHlsUrl: 'https://aasthaott.akamaized.net/110923/smil:aasthatelugu.smil/playlist.m3u8',
  },
  'raj music': {
    category: 'Music',
    epg: 'Raj Musix 24x7 Non-Stop Telugu Hits',
    logoColor: '#7c3aed',
    label: 'Raj Musix Telugu',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_RAJ_MUSIX_TELUGU/images/LOGO_HD/image.png',
    directHlsUrl: 'https://cdn.pishow.tv/ott/live/1213/master.m3u8',
  },
  'dd yadagiri': {
    category: 'Entertainment',
    epg: 'Doordarshan DD Yadagiri Telangana',
    logoColor: '#1d4ed8',
    label: 'DD Yadagiri',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DD_YADAGIRI/images/LOGO_HD/image.png',
    officialWebsite: 'https://prasarbharati.gov.in',
    directHlsUrl: 'https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/c89fa6d6f5864ac29670d6f91cb7e32a/index.m3u8',
  },
  'dd saptagiri': {
    category: 'Entertainment',
    epg: 'Doordarshan DD Saptagiri Andhra',
    logoColor: '#1e40af',
    label: 'DD Saptagiri',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DD_SAPTAGIRI/images/LOGO_HD/image.png',
    directHlsUrl: 'https://cdn.pishow.tv/ott/live/22/master.m3u8',
  },
  'metro': {
    category: 'Cable TV',
    epg: 'Metro TV Regional Cable News & Local City Reporting',
    logoColor: '#374151',
    label: 'Metro TV',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Metro_TV.png',
    directHlsUrl: 'https://mercury.streambridge.link:8042/telugu/metrotv/index.m3u8',
  },
  'metro tv': {
    category: 'Cable TV',
    epg: 'Metro TV Regional Cable News & Local City Reporting',
    logoColor: '#374151',
    label: 'Metro TV',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Metro_TV.png',
    directHlsUrl: 'https://mercury.streambridge.link:8042/telugu/metrotv/index.m3u8',
  },
  'hmtv': {
    category: 'News',
    epg: 'HMTV News Hour Live & State Debate',
    logoColor: '#b91c1c',
    label: 'HMTV News',
    logo: 'https://dtil.tmsimg.com/assets/s143136_ld_h15_aa.png?lock=720x540',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/HMTV/index.m3u8',
    officialWebsite: 'https://www.hmtvlive.com/',
  },
  't news': {
    category: 'News',
    epg: 'T News Telangana Round-Up & Headlines',
    logoColor: '#e11d48',
    label: 'T News Telugu',
    logo: 'https://dtil.tmsimg.com/assets/s143919_ld_h15_aa.png?lock=720x540',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/TNews/index.m3u8',
    officialWebsite: 'https://tnewstelugu.com/',
  },
  'tnews': {
    category: 'News',
    epg: 'T News Telangana Round-Up & Headlines',
    logoColor: '#e11d48',
    label: 'T News Telugu',
    logo: 'https://dtil.tmsimg.com/assets/s143919_ld_h15_aa.png?lock=720x540',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/TNews/index.m3u8',
    officialWebsite: 'https://tnewstelugu.com/',
  },
  'suman tv': {
    category: 'Entertainment',
    epg: 'Suman TV Exclusive Celebrity Specials',
    logoColor: '#ea580c',
    label: 'Suman TV',
    logo: 'https://yt3.ggpht.com/o6OqesX0q8_m0h2a92nDBzvYIpFlP63C6ZUeblanym9PFWvmu5_KGrm6wOlEIRAyTxlRIuneNw=s500-c-k-c0x00ffffff-no-rj',
  },
  'idream movies': {
    category: 'Movies',
    epg: 'iDream Tollywood Matinee Movie Premiere',
    logoColor: '#7c3aed',
    label: 'iDream Telugu Movies',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_nVnQIDi1gMc-4cunb63p1PAl_zfozOWocAva8Ov56NYHw=s500-c-k-c0x00ffffff-no-rj',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=PVOwSwVFuBc',
  },
  'shalimar cinema': {
    category: 'Movies',
    epg: 'Shalimar Golden Classics Non-Stop 24x7',
    logoColor: '#c026d3',
    label: 'Shalimar Telugu Cinema',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_mrLgYC70ISFQndKsxnDZOdjSkiEU2emfgAw7GBn62d234=s500-c-k-c0x00ffffff-no-rj',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=3iHHGOok76s',
  },
  'lahari music': {
    category: 'Music',
    epg: 'Lahari Tollywood Chartbusters & Melodies',
    logoColor: '#2563eb',
    label: 'Lahari Music Telugu',
    logo: 'https://yt3.ggpht.com/Qbi5uphzRSBI-MR3udMVPQZGjDrtxrRqTx4vVZerkSmRy6oZ_JbkQoOl8fi_SGV1hR0u9GJR=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://www.youtube.com/@LahariMusicIndia',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=kqxULxrV_uE',
  },
  // --- LOCAL CABLE TV TELUGU CHANNELS ---
  'cvr news': {
    category: 'Cable TV',
    epg: 'CVR News 24/7 Andhra & Telangana Cable Headlines',
    logoColor: '#0284c7',
    label: 'CVR News',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/CVR_News.png',
    officialWebsite: 'https://cvrnews.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=SChm4DyivOU',
  },
  'cvr health': {
    category: 'Cable TV',
    epg: 'CVR Health Arogyam Special & Medical Consult',
    logoColor: '#059669',
    label: 'CVR Health',
    logo: 'https://i.imgur.com/bCyW32I.png',
    officialWebsite: 'https://cvrnews.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=GgQQEGY3Vp8',
  },
  'cvr om spiritual': {
    category: 'Cable TV',
    epg: 'CVR OM Spiritual Darshanam & Satsang',
    logoColor: '#b45309',
    label: 'CVR OM Spiritual',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/CVR_OM_Spiritual.png',
    officialWebsite: 'https://cvrnews.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=QR4NvHwwSUM',
  },
  'cvr om': {
    category: 'Cable TV',
    epg: 'CVR OM Spiritual Bhakthi Darshan',
    logoColor: '#b45309',
    label: 'CVR OM Spiritual',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/CVR_OM_Spiritual.png',
    officialWebsite: 'https://cvrnews.com',
  },
  'cvr': {
    category: 'Cable TV',
    epg: 'CVR Telugu Cable Broadcast',
    logoColor: '#0284c7',
    label: 'CVR Network',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/CVR_News.png',
    officialWebsite: 'https://cvrnews.com',
  },
  'tcn news': {
    category: 'Cable TV',
    epg: 'TCN News Ground Report & Coastal AP Cable Bulletin',
    logoColor: '#ea580c',
    label: 'TCN News',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_kXlQCvul5XVRV4i_WQkqvECjObH3nF9yYpWtSMG22XwQ=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'http://tcndigital.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=uM7PHpgxK1Q',
  },
  'tcn': {
    category: 'Cable TV',
    epg: 'Tanuku Communication Network Local Cable Broadcast',
    logoColor: '#ea580c',
    label: 'TCN Cable TV',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_kXlQCvul5XVRV4i_WQkqvECjObH3nF9yYpWtSMG22XwQ=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'http://tcndigital.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=uM7PHpgxK1Q',
  },
  'mahaa news': {
    category: 'Cable TV',
    epg: 'Mahaa News 24/7 Live Prime Cable Bulletins',
    logoColor: '#dc2626',
    label: 'Mahaa News',
    logo: 'https://i.imgur.com/buT76vR.png',
    officialWebsite: 'https://mahaanews.tv/',
    directHlsUrl: 'https://mumt07.tangotv.in/zHjX9OFlMAHAANEWS/index.m3u8',
  },
  'mahaa max': {
    category: 'Cable TV',
    epg: 'Mahaa Max Tollywood Masala & Cable Entertainment',
    logoColor: '#be123c',
    label: 'Mahaa Max',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Mahaa_Max.png',
    directHlsUrl: 'https://mumbai-edge.smartplaytv.in/MahaMax/index.m3u8',
  },
  'studio yuva': {
    category: 'Cable TV',
    epg: 'Studio Yuva Cable Entertainment Specials',
    logoColor: '#0284c7',
    label: 'Studio Yuva',
    logo: 'https://i.imgur.com/BOhgz2T.png',
    directHlsUrl: 'https://mumt01.tangotv.in/O5aw8Zn3STUDIOYUVA/index.m3u8',
  },
  'express tv': {
    category: 'Cable TV',
    epg: 'Express TV Ground Report & Speed 50',
    logoColor: '#0891b2',
    label: 'Express TV',
    logo: 'https://yt3.googleusercontent.com/61wESjytxYFafnKZU-RGdT2u7ETOjF5quYaIOIDhIhGHaitj5xcAo31LHKsMXkOlNNcMnKUm6uY=s500-c-k-c0x00ffffff-no-rj',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=yVn-GtS2gqQ',
  },

  // --- EDUCATION CHANNELS (AP GOVT, TELANGANA GOVT & INSTITUTIONS) ---
  't-sat vidya': {
    category: 'Education',
    epg: 'T-SAT Vidya: Telangana Govt School & College Lessons (Classes 1-10 & Inter)',
    logoColor: '#15803d',
    label: 'T-SAT Vidya (Mana TV)',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://tsat.tv',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=fFsBdBE6UJg',
  },
  'tsat vidya': {
    category: 'Education',
    epg: 'T-SAT Vidya: Telangana Govt School & College Lessons (Classes 1-10 & Inter)',
    logoColor: '#15803d',
    label: 'T-SAT Vidya',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://tsat.tv',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=fFsBdBE6UJg',
  },
  't-sat nipuna': {
    category: 'Education',
    epg: 'T-SAT Nipuna: Telangana Govt TSPSC, Police, DSC & Competitive Exam Prep',
    logoColor: '#166534',
    label: 'T-SAT Nipuna (Mana TV)',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://tsat.tv',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=2f6fbE0lOj0',
  },
  'tsat nipuna': {
    category: 'Education',
    epg: 'T-SAT Nipuna: Telangana Govt TSPSC, Police, DSC & Competitive Exam Prep',
    logoColor: '#166534',
    label: 'T-SAT Nipuna',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://tsat.tv',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=2f6fbE0lOj0',
  },
  't-sat network': {
    category: 'Education',
    epg: 'T-SAT Network: Govt of Telangana Skills & Academic Training Live Feed',
    logoColor: '#047857',
    label: 'T-SAT Network',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://tsat.tv',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=ze8a2CBDVeI',
  },
  'tsat': {
    category: 'Education',
    epg: 'T-SAT Telangana Government Educational Channel',
    logoColor: '#15803d',
    label: 'T-SAT Mana TV',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://tsat.tv',
  },
  'dd saptagiri education': {
    category: 'Education',
    epg: 'Andhra Pradesh Govt AP SCERT Vidya Varadhi & Digital Classroom Lessons',
    logoColor: '#1e40af',
    label: 'DD Saptagiri Education (Mana TV AP)',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DD_SAPTAGIRI/images/LOGO_HD/image.png',
    officialWebsite: 'https://prasarbharati.gov.in',
    directHlsUrl: 'https://d2lk5u59tns74c.cloudfront.net/out/v1/26e915d6d12b4a06822c5e33c088ed56/index.m3u8',
  },
  'dd yadagiri education': {
    category: 'Education',
    epg: 'Telangana Govt TS SCERT School Lessons & Collegiate Distance Learning',
    logoColor: '#1d4ed8',
    label: 'DD Yadagiri Education (Telangana)',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DD_YADAGIRI/images/LOGO_HD/image.png',
    officialWebsite: 'https://prasarbharati.gov.in',
    directHlsUrl: 'https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/c89fa6d6f5864ac29670d6f91cb7e32a/index.m3u8',
  },
  'pm evidya telugu': {
    category: 'Education',
    epg: 'PM eVIDYA Telugu (DTH 28): AP & Central Government School Education',
    logoColor: '#0284c7',
    label: 'PM eVIDYA Telugu',
    logo: 'https://dtil.tmsimg.com/assets/s143136_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://swayamprabha.gov.in',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=fFsBdBE6UJg',
  },
  'evidya': {
    category: 'Education',
    epg: 'PM eVIDYA Telugu Digital Education',
    logoColor: '#0284c7',
    label: 'PM eVIDYA Telugu',
    logo: 'https://dtil.tmsimg.com/assets/s143136_ld_h15_aa.png?lock=720x540',
    officialWebsite: 'https://swayamprabha.gov.in',
  },
  'braou education': {
    category: 'Education',
    epg: 'Dr. B.R. Ambedkar Open University: Degree, PG & Distance Learning Classes',
    logoColor: '#b45309',
    label: 'BRAOU Education',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_kXlQCvul5XVRV4i_WQkqvECjObH3nF9yYpWtSMG22XwQ=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://braou.ac.in',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=MKheuDzvQsc',
  },
  'subhavaartha': {
    category: 'Devotional',
    epg: 'Subhavaartha Divine Morning Fellowship',
    logoColor: '#059669',
    label: 'Subhavaartha TV',
    logo: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SUBHAVAARTHA/images/LOGO_HD/image.png',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=dSxZ9zayVOc',
  },

  // --- NAAPTOL TELUGU ---
  'naaptol telugu': {
    category: 'Cable TV',
    epg: 'Naaptol Telugu 24/7 Smart Shopping, Gadgets & Daily Deals',
    logoColor: '#e11d48',
    label: 'Naaptol Telugu',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Telugu_Naaptol.png',
    officialWebsite: 'https://www.naaptol.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=8YskrKP96mE',
  },
  'naaptol': {
    category: 'Cable TV',
    epg: 'Naaptol Telugu 24/7 Smart Shopping, Gadgets & Daily Deals',
    logoColor: '#e11d48',
    label: 'Naaptol Telugu',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Telugu_Naaptol.png',
    officialWebsite: 'https://www.naaptol.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=8YskrKP96mE',
  },

  // --- VISSA TV ---
  'vissatv': {
    category: 'Cable TV',
    epg: 'Vissa TV: Raj Network Non-Stop Comedy Shows & Telugu Cinema',
    logoColor: '#d97706',
    label: 'Vissa TV',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Vissa_TV.png',
    directHlsUrl: 'https://mumt07.tangotv.in/zHjX9OFlVISSATV/index.m3u8',
  },
  'vissa tv': {
    category: 'Cable TV',
    epg: 'Vissa TV: Raj Network Non-Stop Comedy Shows & Telugu Cinema',
    logoColor: '#d97706',
    label: 'Vissa TV',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Vissa_TV.png',
    directHlsUrl: 'https://mumt07.tangotv.in/zHjX9OFlVISSATV/index.m3u8',
  },
  'vissa': {
    category: 'Cable TV',
    epg: 'Vissa TV: Raj Network Non-Stop Comedy Shows & Telugu Cinema',
    logoColor: '#d97706',
    label: 'Vissa TV',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Vissa_TV.png',
    directHlsUrl: 'https://mumt07.tangotv.in/zHjX9OFlVISSATV/index.m3u8',
  },

  // --- HARE KRSNA TV ---
  'hare krsna tv': {
    category: 'Devotional',
    epg: 'Hare Krsna TV 24x7 ISKCON Vedic Discourses, Kirtan & Bhajans',
    logoColor: '#ea580c',
    label: 'Hare Krsna TV',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_kXlQCvul5XVRV4i_WQkqvECjObH3nF9yYpWtSMG22XwQ=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://harekrsnatv.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=SXALgikY3NM',
  },
  'hare krishna tv': {
    category: 'Devotional',
    epg: 'Hare Krsna TV 24x7 ISKCON Vedic Discourses, Kirtan & Bhajans',
    logoColor: '#ea580c',
    label: 'Hare Krsna TV',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_kXlQCvul5XVRV4i_WQkqvECjObH3nF9yYpWtSMG22XwQ=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://harekrsnatv.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=SXALgikY3NM',
  },
  'hare krsna': {
    category: 'Devotional',
    epg: 'Hare Krsna TV 24x7 ISKCON Vedic Discourses, Kirtan & Bhajans',
    logoColor: '#ea580c',
    label: 'Hare Krsna TV',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_kXlQCvul5XVRV4i_WQkqvECjObH3nF9yYpWtSMG22XwQ=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://harekrsnatv.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=SXALgikY3NM',
  },
  'hare krishna': {
    category: 'Devotional',
    epg: 'Hare Krsna TV 24x7 ISKCON Vedic Discourses, Kirtan & Bhajans',
    logoColor: '#ea580c',
    label: 'Hare Krsna TV',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_kXlQCvul5XVRV4i_WQkqvECjObH3nF9yYpWtSMG22XwQ=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://harekrsnatv.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=SXALgikY3NM',
  },

  // --- CVR HEALTH (Additional aliases) ---
  'cvr health tv': {
    category: 'Cable TV',
    epg: 'CVR Health Arogyam Special & Medical Consult 24/7',
    logoColor: '#059669',
    label: 'CVR Health',
    logo: 'https://i.imgur.com/bCyW32I.png',
    officialWebsite: 'https://cvrnews.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=GgQQEGY3Vp8',
  },
  'cvrhealth': {
    category: 'Cable TV',
    epg: 'CVR Health Arogyam Special & Medical Consult 24/7',
    logoColor: '#059669',
    label: 'CVR Health',
    logo: 'https://i.imgur.com/bCyW32I.png',
    officialWebsite: 'https://cvrnews.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=GgQQEGY3Vp8',
  },

  // --- MANA TV / AP PRIME TV ---
  'mana tv ap': {
    category: 'Education',
    epg: 'Mana TV AP: Andhra Pradesh State Education & Digital Lessons (SAPNET)',
    logoColor: '#0369a1',
    label: 'Mana TV (AP SAPNET)',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://sapnet.ap.gov.in',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=fFsBdBE6UJg',
  },
  'manatv': {
    category: 'Education',
    epg: 'Mana TV: State Govt Educational & Distance Learning Lessons',
    logoColor: '#0369a1',
    label: 'Mana TV (SAPNET)',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://sapnet.ap.gov.in',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=fFsBdBE6UJg',
  },
  'mana tv': {
    category: 'Education',
    epg: 'Mana TV: State Govt Educational & Distance Learning Lessons',
    logoColor: '#0369a1',
    label: 'Mana TV',
    logo: 'https://yt3.googleusercontent.com/_xvprASQwB_XoWe0qp0XA6q3PUgolYOwTeItcsoV_hUeI4LWFfh7kxxC2POee_GfHxRjeu5t=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://sapnet.ap.gov.in',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=fFsBdBE6UJg',
  },
  'ap prime tv': {
    category: 'Cable TV',
    epg: 'AP Prime TV 24/7 Andhra Pradesh Regional News & Cable Broadcast',
    logoColor: '#b91c1c',
    label: 'AP Prime TV',
    logo: 'https://yt3.googleusercontent.com/61wESjytxYFafnKZU-RGdT2u7ETOjF5quYaIOIDhIhGHaitj5xcAo31LHKsMXkOlNNcMnKUm6uY=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://apprimetv.com/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=II_m28Bm-iM',
  },
  'ap prime': {
    category: 'Cable TV',
    epg: 'AP Prime TV 24/7 Andhra Pradesh Regional News & Cable Broadcast',
    logoColor: '#b91c1c',
    label: 'AP Prime TV',
    logo: 'https://yt3.googleusercontent.com/61wESjytxYFafnKZU-RGdT2u7ETOjF5quYaIOIDhIhGHaitj5xcAo31LHKsMXkOlNNcMnKUm6uY=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://apprimetv.com/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=II_m28Bm-iM',
  },

  // --- SITI CINEMA / SITI MOVIES ---
  'siti cinema': {
    category: 'Movies',
    epg: 'Siti Cinema 24x7 Non-Stop Tollywood Blockbusters & Local Hits',
    logoColor: '#c026d3',
    label: 'Siti Cinema',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Siti_Movies.png',
    officialWebsite: 'https://www.sitinetworks.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=DNdWH0sjOnI',
  },
  'siti movies': {
    category: 'Movies',
    epg: 'Siti Movies 24x7 Non-Stop Tollywood Blockbusters & Local Hits',
    logoColor: '#c026d3',
    label: 'Siti Movies',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Siti_Movies.png',
    officialWebsite: 'https://www.sitinetworks.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=DNdWH0sjOnI',
  },
  'siti': {
    category: 'Movies',
    epg: 'Siti Cable Tollywood Cinema Broadcast',
    logoColor: '#c026d3',
    label: 'Siti Cinema',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Siti_Movies.png',
    officialWebsite: 'https://www.sitinetworks.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=DNdWH0sjOnI',
  },

  // --- HATHWAY MOVIES ---
  'hathway movies': {
    category: 'Movies',
    epg: 'Hathway Movies 24/7 Action, Comedy & Family Telugu Cinema',
    logoColor: '#4f46e5',
    label: 'Hathway Movies',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Hathway_Movies.png',
    officialWebsite: 'https://www.hathway.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=hFtD04G1h-g',
  },
  'hathway telugu': {
    category: 'Movies',
    epg: 'Hathway Telugu Cinema: 24/7 Tollywood Hits',
    logoColor: '#4f46e5',
    label: 'Hathway Movies',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Hathway_Movies.png',
    officialWebsite: 'https://www.hathway.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=hFtD04G1h-g',
  },
  'hathway': {
    category: 'Movies',
    epg: 'Hathway Movies 24/7 Action, Comedy & Family Telugu Cinema',
    logoColor: '#4f46e5',
    label: 'Hathway Movies',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Hathway_Movies.png',
    officialWebsite: 'https://www.hathway.com',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=hFtD04G1h-g',
  },

  // --- LOCAL TALKIES ---
  'local takies': {
    category: 'Movies',
    epg: 'Local Talkies 24x7 Non-Stop Telugu Short Films, Comedy & Cinema',
    logoColor: '#dc2626',
    label: 'Local Talkies',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_mrLgYC70ISFQndKsxnDZOdjSkiEU2emfgAw7GBn62d234=s500-c-k-c0x00ffffff-no-rj',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=B2tTOjsan-E',
  },
  'local talkies': {
    category: 'Movies',
    epg: 'Local Talkies 24x7 Non-Stop Telugu Short Films, Comedy & Cinema',
    logoColor: '#dc2626',
    label: 'Local Talkies',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_mrLgYC70ISFQndKsxnDZOdjSkiEU2emfgAw7GBn62d234=s500-c-k-c0x00ffffff-no-rj',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=B2tTOjsan-E',
  },

  // --- CLASSIC MOVIES ---
  'classic movies': {
    category: 'Movies',
    epg: 'Telugu Classic Movies: Golden Era Evergreen Vintage Masterpieces',
    logoColor: '#b45309',
    label: 'Classic Movies',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_nVnQIDi1gMc-4cunb63p1PAl_zfozOWocAva8Ov56NYHw=s500-c-k-c0x00ffffff-no-rj',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=uzx5ObaAr98',
  },
  'classic cinema': {
    category: 'Movies',
    epg: 'Telugu Classic Movies: Golden Era Evergreen Vintage Masterpieces',
    logoColor: '#b45309',
    label: 'Classic Movies',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_nVnQIDi1gMc-4cunb63p1PAl_zfozOWocAva8Ov56NYHw=s500-c-k-c0x00ffffff-no-rj',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=uzx5ObaAr98',
  },

  // --- K TV (KTV NEW MOVIES) ---
  'k tv': {
    category: 'Movies',
    epg: 'K TV: Non-Stop 24x7 Cinema Blockbusters & Super Hit Premieres',
    logoColor: '#e11d48',
    label: 'K TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-new-movies/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Kucdpv1dHaY',
  },
  'k-tv': {
    category: 'Movies',
    epg: 'K TV: Non-Stop 24x7 Cinema Blockbusters & Super Hit Premieres',
    logoColor: '#e11d48',
    label: 'K TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-new-movies/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Kucdpv1dHaY',
  },
  'ktv': {
    category: 'Movies',
    epg: 'K TV: Non-Stop 24x7 Cinema Blockbusters & Super Hit Premieres',
    logoColor: '#e11d48',
    label: 'K TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-new-movies/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Kucdpv1dHaY',
  },
  'ktv movies': {
    category: 'Movies',
    epg: 'K TV: Non-Stop 24x7 Cinema Blockbusters & Super Hit Premieres',
    logoColor: '#e11d48',
    label: 'K TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-new-movies/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Kucdpv1dHaY',
  },
  'ktv new movies': {
    category: 'Movies',
    epg: 'K TV: Non-Stop 24x7 Cinema Blockbusters & Super Hit Premieres',
    logoColor: '#e11d48',
    label: 'K TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-new-movies/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Kucdpv1dHaY',
  },
  'ktv-new-movies': {
    category: 'Movies',
    epg: 'K TV: Non-Stop 24x7 Cinema Blockbusters & Super Hit Premieres',
    logoColor: '#e11d48',
    label: 'K TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-new-movies/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Kucdpv1dHaY',
  },
  'bhoomtv': {
    category: 'Movies',
    epg: 'K TV: Non-Stop 24x7 Cinema Blockbusters & Super Hit Premieres',
    logoColor: '#e11d48',
    label: 'K TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-new-movies/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Kucdpv1dHaY',
  },

  // --- KTV OLD MOVIES ---
  'ktv old movies': {
    category: 'Movies',
    epg: 'KTV Old Movies: Golden Era Telugu Nostalgic Classics & Evergreen Hits',
    logoColor: '#e11d48',
    label: 'KTV Old Movies',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-old-movies/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=uzx5ObaAr98',
  },
  'ktv-old-movies': {
    category: 'Movies',
    epg: 'KTV Old Movies: Golden Era Telugu Nostalgic Classics & Evergreen Hits',
    logoColor: '#e11d48',
    label: 'KTV Old Movies',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-old-movies/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=uzx5ObaAr98',
  },

  // --- KTV MUSIC ---
  'ktv music': {
    category: 'Music',
    epg: 'KTV Music: 24x7 Non-Stop Tollywood Melodies & Chartbusters',
    logoColor: '#e11d48',
    label: 'KTV Music',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-music/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=kqxULxrV_uE',
  },
  'ktv-music': {
    category: 'Music',
    epg: 'KTV Music: 24x7 Non-Stop Tollywood Melodies & Chartbusters',
    logoColor: '#e11d48',
    label: 'KTV Music',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-music/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=kqxULxrV_uE',
  },

  // --- KTV COMEDY ---
  'ktv comedy': {
    category: 'Entertainment',
    epg: 'KTV Comedy: Non-Stop Tollywood Comedy Scenes, Hilarious Sketches & Pranks',
    logoColor: '#f97316',
    label: 'KTV Comedy',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-comedy/',
    directHlsUrl: 'https://cc-wie8j8y69d2uy.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-wie8j8y69d2uy/WWBI/Amagi/ETV_Comedy_IN/playlist.m3u8',
  },
  'ktv-comedy': {
    category: 'Entertainment',
    epg: 'KTV Comedy: Non-Stop Tollywood Comedy Scenes, Hilarious Sketches & Pranks',
    logoColor: '#f97316',
    label: 'KTV Comedy',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-comedy/',
    directHlsUrl: 'https://cc-wie8j8y69d2uy.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-wie8j8y69d2uy/WWBI/Amagi/ETV_Comedy_IN/playlist.m3u8',
  },

  // --- KTV BHAKTHI ---
  'ktv bhakthi': {
    category: 'Devotional',
    epg: 'KTV Bhakthi: Daily Puja, Stotras, Pravachanams & Spiritual Melodies',
    logoColor: '#ea580c',
    label: 'KTV Bhakthi',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-bhakthi/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=SXALgikY3NM',
  },
  'ktv-bhakthi': {
    category: 'Devotional',
    epg: 'KTV Bhakthi: Daily Puja, Stotras, Pravachanams & Spiritual Melodies',
    logoColor: '#ea580c',
    label: 'KTV Bhakthi',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-bhakthi/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=SXALgikY3NM',
  },

  // --- KTV NEWS ---
  'ktv news': {
    category: 'News',
    epg: 'KTV News: Breaking Headlines, Fast News & Regional Telugu Bulletins',
    logoColor: '#dc2626',
    label: 'KTV News',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-news/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Kucdpv1dHaY',
  },
  'ktv-news': {
    category: 'News',
    epg: 'KTV News: Breaking Headlines, Fast News & Regional Telugu Bulletins',
    logoColor: '#dc2626',
    label: 'KTV News',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/KTV_India_logo.png',
    officialWebsite: 'https://bhoomtv.org/live/ktv-news/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Kucdpv1dHaY',
  },

  // --- TOLLYWOOD TV & PLUS ---
  'tollywood tv': {
    category: 'Movies',
    epg: 'Tollywood TV: Telugu Cinema News, Star Interviews & Movie Trailers',
    logoColor: '#b45309',
    label: 'Tollywood TV',
    logo: generateLogoUrl('Tollywood TV', '#b45309'),
    officialWebsite: 'https://bhoomtv.org/live/tollywood-tv/',
    directHlsUrl: 'https://streams2.sofast.tv/ptnr-khabriya/title-TOLLY-TV-TEL_Khabriya/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/9bb55dff-7a74-43aa-bcf7-ea537e8b9e92/manifest.m3u8',
  },
  'tollywood-tv': {
    category: 'Movies',
    epg: 'Tollywood TV: Telugu Cinema News, Star Interviews & Movie Trailers',
    logoColor: '#b45309',
    label: 'Tollywood TV',
    logo: generateLogoUrl('Tollywood TV', '#b45309'),
    officialWebsite: 'https://bhoomtv.org/live/tollywood-tv/',
    directHlsUrl: 'https://streams2.sofast.tv/ptnr-khabriya/title-TOLLY-TV-TEL_Khabriya/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/9bb55dff-7a74-43aa-bcf7-ea537e8b9e92/manifest.m3u8',
  },
  'tollywood plus': {
    category: 'Movies',
    epg: 'Tollywood Plus: Telugu Action Blockbusters, Movie Gossips & Special Features',
    logoColor: '#b45309',
    label: 'Tollywood Plus',
    logo: generateLogoUrl('Tollywood Plus', '#92400e'),
    officialWebsite: 'https://bhoomtv.org/live/tollywood-plus/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=k8dsD9y_m4E',
  },
  'tollywood-plus': {
    category: 'Movies',
    epg: 'Tollywood Plus: Telugu Action Blockbusters, Movie Gossips & Special Features',
    logoColor: '#b45309',
    label: 'Tollywood Plus',
    logo: generateLogoUrl('Tollywood Plus', '#92400e'),
    officialWebsite: 'https://bhoomtv.org/live/tollywood-plus/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=k8dsD9y_m4E',
  },

  // --- SUPERFINE FILMS TELUGU ---
  'superfine films telugu': {
    category: 'Movies',
    epg: 'Superfine Films Telugu: Premium Telugu Feature Films & Cinema Cinema',
    logoColor: '#dc2626',
    label: 'Superfine Films Telugu',
    logo: generateLogoUrl('Superfine Films', '#b91c1c'),
    officialWebsite: 'https://bhoomtv.org/live/superfine-films-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=ymO9x3Y-vGw',
  },
  'superfine-films-telugu': {
    category: 'Movies',
    epg: 'Superfine Films Telugu: Premium Telugu Feature Films & Cinema Cinema',
    logoColor: '#dc2626',
    label: 'Superfine Films Telugu',
    logo: generateLogoUrl('Superfine Films', '#b91c1c'),
    officialWebsite: 'https://bhoomtv.org/live/superfine-films-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=ymO9x3Y-vGw',
  },
  'superfine films': {
    category: 'Movies',
    epg: 'Superfine Films Telugu: Premium Telugu Feature Films & Cinema Cinema',
    logoColor: '#dc2626',
    label: 'Superfine Films Telugu',
    logo: generateLogoUrl('Superfine Films', '#b91c1c'),
    officialWebsite: 'https://bhoomtv.org/live/superfine-films-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=ymO9x3Y-vGw',
  },

  // --- ETV CINEMA (ETV NETWORK) ---
  'etv cinema': {
    category: 'Movies',
    epg: 'ETV Cinema: Round-The-Clock Telugu Blockbusters, Premiere Classics & Cinema Varadhi',
    logoColor: '#0284c7',
    label: 'ETV Cinema',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/ETV_Cinema.png',
    officialWebsite: 'https://bhoomtv.org/live/etv-cinema/',
    directHlsUrl: 'https://d1z9okhs5q5o80.cloudfront.net/e8903f8e970841deb594cc7c7f11bc8a/etv6N316.m3u8',
  },
  'etv-cinema': {
    category: 'Movies',
    epg: 'ETV Cinema: Round-The-Clock Telugu Blockbusters, Premiere Classics & Cinema Varadhi',
    logoColor: '#0284c7',
    label: 'ETV Cinema',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/ETV_Cinema.png',
    officialWebsite: 'https://bhoomtv.org/live/etv-cinema/',
    directHlsUrl: 'https://d1z9okhs5q5o80.cloudfront.net/e8903f8e970841deb594cc7c7f11bc8a/etv6N316.m3u8',
  },

  // --- ETV PLUS (ETV NETWORK) ---
  'etv plus': {
    category: 'Entertainment',
    epg: 'ETV Plus: Premium Comedy Serials, Entertainment Shows & Family Reality',
    logoColor: '#16a34a',
    label: 'ETV Plus',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/ETV_Plus.png',
    officialWebsite: 'https://bhoomtv.org/live/etv-plus/',
    directHlsUrl: 'https://d1qqzrxc7kpb0u.cloudfront.net/v1/50e3ae620bd6496cb3ac4294c877c36a/airtTA6RA.m3u8',
  },
  'etv-plus': {
    category: 'Entertainment',
    epg: 'ETV Plus: Premium Comedy Serials, Entertainment Shows & Family Reality',
    logoColor: '#16a34a',
    label: 'ETV Plus',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/ETV_Plus.png',
    officialWebsite: 'https://bhoomtv.org/live/etv-plus/',
    directHlsUrl: 'https://d1qqzrxc7kpb0u.cloudfront.net/v1/50e3ae620bd6496cb3ac4294c877c36a/airtTA6RA.m3u8',
  },

  // --- ETV BEATS (ETV NETWORK) ---
  'etv beats': {
    category: 'Music',
    epg: 'ETV Beats: Non-Stop Tollywood Beats, Party Anthems & Romantic Melodies',
    logoColor: '#db2777',
    label: 'ETV Beats',
    logo: generateLogoUrl('ETV Beats', '#db2777'),
    officialWebsite: 'https://bhoomtv.org/live/etv-beats/',
    directHlsUrl: 'https://cc-szivnms4rlah6.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-szivnms4rlah6/WWBI/Amagi/ETV_Music_IN/playlist.m3u8',
  },
  'etv-beats': {
    category: 'Music',
    epg: 'ETV Beats: Non-Stop Tollywood Beats, Party Anthems & Romantic Melodies',
    logoColor: '#db2777',
    label: 'ETV Beats',
    logo: generateLogoUrl('ETV Beats', '#db2777'),
    officialWebsite: 'https://bhoomtv.org/live/etv-beats/',
    directHlsUrl: 'https://cc-szivnms4rlah6.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-szivnms4rlah6/WWBI/Amagi/ETV_Music_IN/playlist.m3u8',
  },

  // --- ETV LIFE (ETV NETWORK) ---
  'etv life': {
    category: 'News',
    epg: 'ETV Life: Health, Wellness, Ayurveda, Yoga & Lifestyle Guide',
    logoColor: '#059669',
    label: 'ETV Life',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/ETV_Life.png',
    officialWebsite: 'https://bhoomtv.org/live/etv-life/',
    directHlsUrl: 'https://d2dgecfolnmfcv.cloudfront.net/v1/master/9d43eacaed199f8d5883927e7aef514a8a08e108/ETV_LIFE_H264-5_cloud_in/index.m3u8',
  },
  'etv-life': {
    category: 'News',
    epg: 'ETV Life: Health, Wellness, Ayurveda, Yoga & Lifestyle Guide',
    logoColor: '#059669',
    label: 'ETV Life',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/ETV_Life.png',
    officialWebsite: 'https://bhoomtv.org/live/etv-life/',
    directHlsUrl: 'https://d2dgecfolnmfcv.cloudfront.net/v1/master/9d43eacaed199f8d5883927e7aef514a8a08e108/ETV_LIFE_H264-5_cloud_in/index.m3u8',
  },

  // --- SANATHAN TV ---
  'sanathan tv': {
    category: 'Devotional',
    epg: 'Sanathan TV: Sanatana Dharma, Vedic Rituals, Temple Festivals & Pravachanam',
    logoColor: '#ea580c',
    label: 'Sanathan TV',
    logo: generateLogoUrl('Sanathan TV', '#c2410c'),
    officialWebsite: 'https://bhoomtv.org/live/sanathan-tv/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Ogt93GGAfN8',
  },
  'sanathan-tv': {
    category: 'Devotional',
    epg: 'Sanathan TV: Sanatana Dharma, Vedic Rituals, Temple Festivals & Pravachanam',
    logoColor: '#ea580c',
    label: 'Sanathan TV',
    logo: generateLogoUrl('Sanathan TV', '#c2410c'),
    officialWebsite: 'https://bhoomtv.org/live/sanathan-tv/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Ogt93GGAfN8',
  },
  'sanathan': {
    category: 'Devotional',
    epg: 'Sanathan TV: Sanatana Dharma, Vedic Rituals, Temple Festivals & Pravachanam',
    logoColor: '#ea580c',
    label: 'Sanathan TV',
    logo: generateLogoUrl('Sanathan TV', '#c2410c'),
    officialWebsite: 'https://bhoomtv.org/live/sanathan-tv/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=Ogt93GGAfN8',
  },

  // --- JOGULAMBA TV ---
  'jogulamba tv': {
    category: 'Devotional',
    epg: 'Jogulamba TV: Sri Jogulamba Temple Live Darshanam, Alampur & Bhakthi Sankeerthanam',
    logoColor: '#f59e0b',
    label: 'Jogulamba TV',
    logo: generateLogoUrl('Jogulamba TV', '#d97706'),
    officialWebsite: 'https://bhoomtv.org/live/jogulamba-tv/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=xQ7tOaPeww0',
  },
  'jogulamba-tv': {
    category: 'Devotional',
    epg: 'Jogulamba TV: Sri Jogulamba Temple Live Darshanam, Alampur & Bhakthi Sankeerthanam',
    logoColor: '#f59e0b',
    label: 'Jogulamba TV',
    logo: generateLogoUrl('Jogulamba TV', '#d97706'),
    officialWebsite: 'https://bhoomtv.org/live/jogulamba-tv/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=xQ7tOaPeww0',
  },
  'jogulamba': {
    category: 'Devotional',
    epg: 'Jogulamba TV: Sri Jogulamba Temple Live Darshanam, Alampur & Bhakthi Sankeerthanam',
    logoColor: '#f59e0b',
    label: 'Jogulamba TV',
    logo: generateLogoUrl('Jogulamba TV', '#d97706'),
    officialWebsite: 'https://bhoomtv.org/live/jogulamba-tv/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=xQ7tOaPeww0',
  },

  // --- SATYA INFOCUS TELUGU ---
  'satya infocus telugu': {
    category: 'News',
    epg: 'Satya Infocus Telugu: Investigative Journalism, Ground Reality & Special Analysis',
    logoColor: '#2563eb',
    label: 'Satya Infocus Telugu',
    logo: generateLogoUrl('Satya Infocus', '#1d4ed8'),
    officialWebsite: 'https://bhoomtv.org/live/satya-infocus-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=L1LP9UbF188',
  },
  'satya-infocus-telugu': {
    category: 'News',
    epg: 'Satya Infocus Telugu: Investigative Journalism, Ground Reality & Special Analysis',
    logoColor: '#2563eb',
    label: 'Satya Infocus Telugu',
    logo: generateLogoUrl('Satya Infocus', '#1d4ed8'),
    officialWebsite: 'https://bhoomtv.org/live/satya-infocus-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=L1LP9UbF188',
  },
  'satya infocus': {
    category: 'News',
    epg: 'Satya Infocus Telugu: Investigative Journalism, Ground Reality & Special Analysis',
    logoColor: '#2563eb',
    label: 'Satya Infocus Telugu',
    logo: generateLogoUrl('Satya Infocus', '#1d4ed8'),
    officialWebsite: 'https://bhoomtv.org/live/satya-infocus-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=L1LP9UbF188',
  },

  // --- CHANAKYA NEWS TELUGU ---
  'chanakya news telugu': {
    category: 'News',
    epg: 'Chanakya News Telugu: Political Debate, Headlines & Live Coverage',
    logoColor: '#dc2626',
    label: 'Chanakya News Telugu',
    logo: generateLogoUrl('Chanakya News', '#b91c1c'),
    officialWebsite: 'https://bhoomtv.org/live/chanakya-news-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=IBXrCrdBs0w',
  },
  'chanakya-news-telugu': {
    category: 'News',
    epg: 'Chanakya News Telugu: Political Debate, Headlines & Live Coverage',
    logoColor: '#dc2626',
    label: 'Chanakya News Telugu',
    logo: generateLogoUrl('Chanakya News', '#b91c1c'),
    officialWebsite: 'https://bhoomtv.org/live/chanakya-news-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=IBXrCrdBs0w',
  },
  'chanakya news': {
    category: 'News',
    epg: 'Chanakya News Telugu: Political Debate, Headlines & Live Coverage',
    logoColor: '#dc2626',
    label: 'Chanakya News Telugu',
    logo: generateLogoUrl('Chanakya News', '#b91c1c'),
    officialWebsite: 'https://bhoomtv.org/live/chanakya-news-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=IBXrCrdBs0w',
  },

  // --- MEDIA TODAY TELUGU ---
  'media today telugu': {
    category: 'News',
    epg: 'Media Today Telugu: Digital News Bulletin, Speed News & Telugu States Updates',
    logoColor: '#7c3aed',
    label: 'Media Today Telugu',
    logo: generateLogoUrl('Media Today', '#6d28d9'),
    officialWebsite: 'https://bhoomtv.org/live/media-today-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=oZ2UHalUfxM',
  },
  'media-today-telugu': {
    category: 'News',
    epg: 'Media Today Telugu: Digital News Bulletin, Speed News & Telugu States Updates',
    logoColor: '#7c3aed',
    label: 'Media Today Telugu',
    logo: generateLogoUrl('Media Today', '#6d28d9'),
    officialWebsite: 'https://bhoomtv.org/live/media-today-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=oZ2UHalUfxM',
  },
  'media today': {
    category: 'News',
    epg: 'Media Today Telugu: Digital News Bulletin, Speed News & Telugu States Updates',
    logoColor: '#7c3aed',
    label: 'Media Today Telugu',
    logo: generateLogoUrl('Media Today', '#6d28d9'),
    officialWebsite: 'https://bhoomtv.org/live/media-today-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=oZ2UHalUfxM',
  },

  // --- JAI BHEEM TV ---
  'jai bheem tv': {
    category: 'News',
    epg: 'Jai Bheem TV: Voice of People, Social Awareness & Cultural Programs',
    logoColor: '#1d4ed8',
    label: 'Jai Bheem TV',
    logo: generateLogoUrl('Jai Bheem TV', '#1e40af'),
    officialWebsite: 'https://bhoomtv.org/live/jai-bheem-tv/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=-mV6ZqAP87A',
  },
  'jai-bheem-tv': {
    category: 'News',
    epg: 'Jai Bheem TV: Voice of People, Social Awareness & Cultural Programs',
    logoColor: '#1d4ed8',
    label: 'Jai Bheem TV',
    logo: generateLogoUrl('Jai Bheem TV', '#1e40af'),
    officialWebsite: 'https://bhoomtv.org/live/jai-bheem-tv/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=-mV6ZqAP87A',
  },
  'jai bheem': {
    category: 'News',
    epg: 'Jai Bheem TV: Voice of People, Social Awareness & Cultural Programs',
    logoColor: '#1d4ed8',
    label: 'Jai Bheem TV',
    logo: generateLogoUrl('Jai Bheem TV', '#1e40af'),
    officialWebsite: 'https://bhoomtv.org/live/jai-bheem-tv/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=-mV6ZqAP87A',
  },

  // --- GEMINI MUSIC (SUN TV NETWORK TELUGU MUSIC) ---
  'gemini music': {
    category: 'Music',
    epg: 'Gemini Music 24x7 Non-Stop Tollywood Hits, Super Hit Mornings & Live Countdown',
    logoColor: '#ea580c',
    label: 'Gemini Music',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Gemini_Music.png',
    officialWebsite: 'https://www.sunnetwork.in/gemini-music',
    directYoutubeUrl: 'https://www.youtube.com/live/s4zM_iSE6J0',
  },
  'geminimusic': {
    category: 'Music',
    epg: 'Gemini Music 24x7 Non-Stop Tollywood Hits, Super Hit Mornings & Live Countdown',
    logoColor: '#ea580c',
    label: 'Gemini Music',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Gemini_Music.png',
    officialWebsite: 'https://www.sunnetwork.in/gemini-music',
    directYoutubeUrl: 'https://www.youtube.com/live/s4zM_iSE6J0',
  },

  // --- SUN MUSIC (SUN TV NETWORK 24X7 MUSIC) ---
  'sun music': {
    category: 'Music',
    epg: 'Sun Music 24x7 Non-Stop South Hits, Super Hits & Live Request Jukebox',
    logoColor: '#0284c7',
    label: 'Sun Music',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Sun_Music.png',
    officialWebsite: 'https://www.sunnetwork.in/sun-music',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=t7G5plbq6oo',
  },
  'sunmusic': {
    category: 'Music',
    epg: 'Sun Music 24x7 Non-Stop South Hits, Super Hits & Live Request Jukebox',
    logoColor: '#0284c7',
    label: 'Sun Music',
    logo: 'https://jiotvimages.cdn.jio.com/dare_images/images/Sun_Music.png',
    officialWebsite: 'https://www.sunnetwork.in/sun-music',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=t7G5plbq6oo',
  },

  // --- WOW KIDZ TELUGU (COSMOS-MAYA KIDS) ---
  'wow kidz telugu': {
    category: 'Kids',
    epg: 'Wow Kidz Telugu: Non-Stop Vir The Robot Boy, Chacha Bhatija & Motu Patlu Cartoons',
    logoColor: '#f59e0b',
    label: 'Wow Kidz Telugu',
    logo: 'https://yt3.googleusercontent.com/a-/AOh14GjmTK9uPWtjKp6JJj_Sf0M_N-sj6u3CE2BLSw=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://bhoomtv.me/live/wow-kidz-telugu/',
    directHlsUrl: 'https://yuppparoriglin.akamaized.net/181224/smil:wowkidztelgu.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b',
  },
  'wow kidz': {
    category: 'Kids',
    epg: 'Wow Kidz Telugu: Non-Stop Vir The Robot Boy, Chacha Bhatija & Motu Patlu Cartoons',
    logoColor: '#f59e0b',
    label: 'Wow Kidz Telugu',
    logo: 'https://yt3.googleusercontent.com/a-/AOh14GjmTK9uPWtjKp6JJj_Sf0M_N-sj6u3CE2BLSw=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://bhoomtv.me/live/wow-kidz-telugu/',
    directHlsUrl: 'https://yuppparoriglin.akamaized.net/181224/smil:wowkidztelgu.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b',
  },
  'wow-kidz-telugu': {
    category: 'Kids',
    epg: 'Wow Kidz Telugu: Non-Stop Vir The Robot Boy, Chacha Bhatija & Motu Patlu Cartoons',
    logoColor: '#f59e0b',
    label: 'Wow Kidz Telugu',
    logo: 'https://yt3.googleusercontent.com/a-/AOh14GjmTK9uPWtjKp6JJj_Sf0M_N-sj6u3CE2BLSw=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://bhoomtv.me/live/wow-kidz-telugu/',
    directHlsUrl: 'https://yuppparoriglin.akamaized.net/181224/smil:wowkidztelgu.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b',
  },
  'wowkidz telugu': {
    category: 'Kids',
    epg: 'Wow Kidz Telugu: Non-Stop Vir The Robot Boy, Chacha Bhatija & Motu Patlu Cartoons',
    logoColor: '#f59e0b',
    label: 'Wow Kidz Telugu',
    logo: 'https://yt3.googleusercontent.com/a-/AOh14GjmTK9uPWtjKp6JJj_Sf0M_N-sj6u3CE2BLSw=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://bhoomtv.me/live/wow-kidz-telugu/',
    directHlsUrl: 'https://yuppparoriglin.akamaized.net/181224/smil:wowkidztelgu.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b',
  },
  'wowkidz': {
    category: 'Kids',
    epg: 'Wow Kidz Telugu: Non-Stop Vir The Robot Boy, Chacha Bhatija & Motu Patlu Cartoons',
    logoColor: '#f59e0b',
    label: 'Wow Kidz Telugu',
    logo: 'https://yt3.googleusercontent.com/a-/AOh14GjmTK9uPWtjKp6JJj_Sf0M_N-sj6u3CE2BLSw=s500-c-k-c0x00ffffff-no-rj',
    officialWebsite: 'https://bhoomtv.me/live/wow-kidz-telugu/',
    directHlsUrl: 'https://yuppparoriglin.akamaized.net/181224/smil:wowkidztelgu.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b',
  },

  // --- TELEMAX TELUGU ---
  'telemax telugu': {
    category: 'Entertainment',
    epg: 'Telemax Telugu: Daily Serials, Comedy Shows & Telugu Non-Stop Entertainment',
    logoColor: '#e11d48',
    label: 'Telemax Telugu',
    logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="tmx" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23e11d48"/><stop offset="100%" stop-color="%239333ea"/></linearGradient></defs><rect width="160" height="160" rx="32" fill="url(%23tmx)"/><circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.15"/><text x="80" y="72" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="22" fill="%23ffffff" text-anchor="middle" letter-spacing="1.5">TELEMAX</text><rect x="40" y="88" width="80" height="22" rx="11" fill="%23fbbf24"/><text x="80" y="103" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="800" font-size="12" fill="%230f172a" text-anchor="middle" letter-spacing="1">TELUGU</text></svg>',
    officialWebsite: 'https://bhoomtv.me/live/telemax-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YsqCtfCjhO8',
  },
  'telemax': {
    category: 'Entertainment',
    epg: 'Telemax Telugu: Daily Serials, Comedy Shows & Telugu Non-Stop Entertainment',
    logoColor: '#e11d48',
    label: 'Telemax Telugu',
    logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="tmx" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23e11d48"/><stop offset="100%" stop-color="%239333ea"/></linearGradient></defs><rect width="160" height="160" rx="32" fill="url(%23tmx)"/><circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.15"/><text x="80" y="72" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="22" fill="%23ffffff" text-anchor="middle" letter-spacing="1.5">TELEMAX</text><rect x="40" y="88" width="80" height="22" rx="11" fill="%23fbbf24"/><text x="80" y="103" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="800" font-size="12" fill="%230f172a" text-anchor="middle" letter-spacing="1">TELUGU</text></svg>',
    officialWebsite: 'https://bhoomtv.me/live/telemax-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YsqCtfCjhO8',
  },
  'telemax-telugu': {
    category: 'Entertainment',
    epg: 'Telemax Telugu: Daily Serials, Comedy Shows & Telugu Non-Stop Entertainment',
    logoColor: '#e11d48',
    label: 'Telemax Telugu',
    logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="tmx" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23e11d48"/><stop offset="100%" stop-color="%239333ea"/></linearGradient></defs><rect width="160" height="160" rx="32" fill="url(%23tmx)"/><circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.15"/><text x="80" y="72" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="22" fill="%23ffffff" text-anchor="middle" letter-spacing="1.5">TELEMAX</text><rect x="40" y="88" width="80" height="22" rx="11" fill="%23fbbf24"/><text x="80" y="103" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="800" font-size="12" fill="%230f172a" text-anchor="middle" letter-spacing="1">TELUGU</text></svg>',
    officialWebsite: 'https://bhoomtv.me/live/telemax-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YsqCtfCjhO8',
  },
  'telemaxtelugu': {
    category: 'Entertainment',
    epg: 'Telemax Telugu: Daily Serials, Comedy Shows & Telugu Non-Stop Entertainment',
    logoColor: '#e11d48',
    label: 'Telemax Telugu',
    logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="tmx" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23e11d48"/><stop offset="100%" stop-color="%239333ea"/></linearGradient></defs><rect width="160" height="160" rx="32" fill="url(%23tmx)"/><circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.15"/><text x="80" y="72" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="22" fill="%23ffffff" text-anchor="middle" letter-spacing="1.5">TELEMAX</text><rect x="40" y="88" width="80" height="22" rx="11" fill="%23fbbf24"/><text x="80" y="103" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="800" font-size="12" fill="%230f172a" text-anchor="middle" letter-spacing="1">TELUGU</text></svg>',
    officialWebsite: 'https://bhoomtv.me/live/telemax-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=YsqCtfCjhO8',
  },

  // --- 2 TELUGU ---
  '2 telugu': {
    category: 'Entertainment',
    epg: '2 Telugu: 24x7 Non-Stop Telugu Entertainment, Superhit Movies & Special Shows',
    logoColor: '#2563eb',
    label: '2 Telugu',
    logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="twot" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%230284c7"/><stop offset="50%" stop-color="%232563eb"/><stop offset="100%" stop-color="%234f46e5"/></linearGradient><linearGradient id="twoGold" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fde047"/><stop offset="100%" stop-color="%23f59e0b"/></linearGradient></defs><rect width="160" height="160" rx="32" fill="url(%23twot)"/><circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.12"/><text x="80" y="80" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="62" fill="url(%23twoGold)" text-anchor="middle">2</text><rect x="36" y="96" width="88" height="24" rx="12" fill="%23ffffff"/><text x="80" y="113" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="12" fill="%231e3a8a" text-anchor="middle" letter-spacing="2">TELUGU</text></svg>',
    officialWebsite: 'https://bhoomtv.me/live/2-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=x2YwklAQqLA',
  },
  '2-telugu': {
    category: 'Entertainment',
    epg: '2 Telugu: 24x7 Non-Stop Telugu Entertainment, Superhit Movies & Special Shows',
    logoColor: '#2563eb',
    label: '2 Telugu',
    logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="twot" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%230284c7"/><stop offset="50%" stop-color="%232563eb"/><stop offset="100%" stop-color="%234f46e5"/></linearGradient><linearGradient id="twoGold" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fde047"/><stop offset="100%" stop-color="%23f59e0b"/></linearGradient></defs><rect width="160" height="160" rx="32" fill="url(%23twot)"/><circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.12"/><text x="80" y="80" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="62" fill="url(%23twoGold)" text-anchor="middle">2</text><rect x="36" y="96" width="88" height="24" rx="12" fill="%23ffffff"/><text x="80" y="113" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="12" fill="%231e3a8a" text-anchor="middle" letter-spacing="2">TELUGU</text></svg>',
    officialWebsite: 'https://bhoomtv.me/live/2-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=x2YwklAQqLA',
  },
  '2telugu': {
    category: 'Entertainment',
    epg: '2 Telugu: 24x7 Non-Stop Telugu Entertainment, Superhit Movies & Special Shows',
    logoColor: '#2563eb',
    label: '2 Telugu',
    logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="twot" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%230284c7"/><stop offset="50%" stop-color="%232563eb"/><stop offset="100%" stop-color="%234f46e5"/></linearGradient><linearGradient id="twoGold" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fde047"/><stop offset="100%" stop-color="%23f59e0b"/></linearGradient></defs><rect width="160" height="160" rx="32" fill="url(%23twot)"/><circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.12"/><text x="80" y="80" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="62" fill="url(%23twoGold)" text-anchor="middle">2</text><rect x="36" y="96" width="88" height="24" rx="12" fill="%23ffffff"/><text x="80" y="113" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="12" fill="%231e3a8a" text-anchor="middle" letter-spacing="2">TELUGU</text></svg>',
    officialWebsite: 'https://bhoomtv.me/live/2-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=x2YwklAQqLA',
  },
  '2': {
    category: 'Entertainment',
    epg: '2 Telugu: 24x7 Non-Stop Telugu Entertainment, Superhit Movies & Special Shows',
    logoColor: '#2563eb',
    label: '2 Telugu',
    logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="twot" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%230284c7"/><stop offset="50%" stop-color="%232563eb"/><stop offset="100%" stop-color="%234f46e5"/></linearGradient><linearGradient id="twoGold" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fde047"/><stop offset="100%" stop-color="%23f59e0b"/></linearGradient></defs><rect width="160" height="160" rx="32" fill="url(%23twot)"/><circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.12"/><text x="80" y="80" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="62" fill="url(%23twoGold)" text-anchor="middle">2</text><rect x="36" y="96" width="88" height="24" rx="12" fill="%23ffffff"/><text x="80" y="113" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="12" fill="%231e3a8a" text-anchor="middle" letter-spacing="2">TELUGU</text></svg>',
    officialWebsite: 'https://bhoomtv.me/live/2-telugu/',
    directYoutubeUrl: 'https://www.youtube.com/watch?v=x2YwklAQqLA',
  },
};

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  // Match youtube.com/watch?v=XYZ
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch && watchMatch[1]) return watchMatch[1];
  
  // Match youtube.com/live/XYZ
  const liveMatch = url.match(/youtube\.com\/live\/([a-zA-Z0-9_-]{11})/);
  if (liveMatch && liveMatch[1]) return liveMatch[1];

  // Match youtu.be/XYZ
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch && shortMatch[1]) return shortMatch[1];

  // Match youtube.com/embed/XYZ or youtube-nocookie.com/embed/XYZ
  const embedMatch = url.match(/youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch && embedMatch[1]) return embedMatch[1];

  // Match youtube.com/shorts/XYZ
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (shortsMatch && shortsMatch[1]) return shortsMatch[1];

  return null;
}

/**
 * Security: Validates that a string is a safe, valid web URL (strictly HTTP or HTTPS)
 * Blocks javascript:, data:, vbscript:, file:, blob: and ill-formed attack payloads
 */
export function isSafeWebUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed.startsWith('https://') && !trimmed.startsWith('http://')) return false;
  if (/^(javascript|data|vbscript|file|blob|about):/i.test(trimmed)) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Security: Sanitizes user-provided channel titles and names against XSS and control code injection
 */
export function sanitizeText(input: string): string {
  if (!input || typeof input !== 'string') return '';
  return input
    .replace(/<[^>]*>/g, '') // Strip HTML tags
    .replace(/[\x00-\x1F\x7F]/g, '') // Strip ASCII control characters
    .trim();
}

export function parseNotepadToChannels(rawText: string): Channel[] {
  const lines = rawText.split('\n');
  const channels: Channel[] = [];
  let channelNumber = 1;
  const seenEntries = new Set<string>();

  // Check if it's M3U playlist format
  if (rawText.includes('#EXTM3U')) {
    return parseM3UPlaylist(rawText);
  }

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i].trim();
    if (!rawLine || rawLine.startsWith('#')) continue;

    // Line format can be:
    // tv:9,https://...
    // ntv:https://...
    // bakthi tv;https://...
    // Channel Name | https://...
    let namePart = '';
    let urlPart = '';

    const colonHttpIdx = rawLine.indexOf('http');
    if (colonHttpIdx > 0) {
      urlPart = rawLine.substring(colonHttpIdx).trim();
      namePart = rawLine.substring(0, colonHttpIdx);
      // Strip trailing punctuation like : or , or ;
      namePart = namePart.replace(/[:;,|]+$/, '').trim();
    } else {
      continue;
    }

    // Sanitize title against script/HTML injection
    namePart = sanitizeText(namePart) || `Channel ${channelNumber}`;

    // Security hardening: validate URL protocol and deduplicate exact name+URL pairs
    const entryKey = `${namePart.toLowerCase()}::${urlPart.toLowerCase()}`;
    if (!urlPart || !isSafeWebUrl(urlPart) || seenEntries.has(entryKey)) {
      continue;
    }
    seenEntries.add(entryKey);

    const lookupKey = namePart.toLowerCase().replace(/[\s_-]+/g, ' ').trim();
    const meta = CHANNEL_METADATA[lookupKey] || findFuzzyMetadata(namePart) || findFuzzyMetadata(urlPart);

    const isDirectHls = urlPart.includes('.m3u8');
    const directYtId = extractYouTubeId(urlPart);
    const mappedHls = meta?.directHlsUrl;
    const mappedYtId = meta?.directYoutubeUrl ? extractYouTubeId(meta.directYoutubeUrl) : null;

    let streamType: Channel['streamType'] = 'web';
    let streamUrl = urlPart;
    let embedUrl = urlPart;

    if (isDirectHls) {
      streamType = 'hls';
      streamUrl = urlPart;
    } else if (directYtId) {
      streamType = 'youtube';
      embedUrl = `https://www.youtube.com/embed/${directYtId}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1`;
      streamUrl = urlPart;
    } else if (mappedHls) {
      // Channel has verified direct HLS live stream feed (CDN)
      streamType = 'hls';
      streamUrl = mappedHls;
    } else if (mappedYtId && meta?.directYoutubeUrl) {
      // Channel has verified embeddable YouTube feed
      streamType = 'youtube';
      embedUrl = `https://www.youtube.com/embed/${mappedYtId}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1`;
      streamUrl = meta.directYoutubeUrl;
    } else {
      streamType = 'web';
      embedUrl = urlPart;
    }

    const cleanTitle = meta?.label || formatChannelTitle(namePart);
    const category = meta?.category || guessCategoryFromName(cleanTitle);
    const channelLogo = meta?.logo || generateLogoUrl(cleanTitle, meta?.logoColor || '#1e293b');
    const activeYtId = directYtId || mappedYtId;

    channels.push({
      id: `ch-${channelNumber}-${activeYtId || Math.random().toString(36).substring(2, 7)}`,
      number: channelNumber,
      name: cleanTitle,
      originalUrl: urlPart,
      streamType,
      streamUrl,
      embedUrl,
      officialWebsite: meta?.officialWebsite,
      category,
      logo: channelLogo,
      logoColor: meta?.logoColor || '#ea580c',
      quality: channelNumber % 3 === 0 ? '4K' : (channelNumber % 2 === 0 ? 'FHD' : 'HD'),
      isFavorite: ['tv9', 'ntv', 'bakthi', 'v6', 'tv5', 'sakshi', 'abn', 'aditya music', 'gemini music', 'sun music', 'etv'].some(k => lookupKey.includes(k)),
      language: 'Telugu',
      epgCurrent: meta?.epg || `${cleanTitle} Live HD Broadcast`,
      epgNext: `${cleanTitle} Telugu Samacharam & Highlights`,
      description: `Official live TV broadcast for ${cleanTitle} in HD.`,
    });

    channelNumber++;
  }

  return channels;
}

export function findFuzzyMetadata(nameOrUrl: string) {
  if (!nameOrUrl) return null;
  const clean = nameOrUrl.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  // 1. Check exact key matching first
  for (const [key, val] of Object.entries(CHANNEL_METADATA)) {
    const normKey = key.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (clean === normKey) {
      return val;
    }
  }

  // 2. Check substring matching
  for (const [key, val] of Object.entries(CHANNEL_METADATA)) {
    const normKey = key.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (normKey.length >= 3 && (clean.includes(normKey) || normKey.includes(clean))) {
      return val;
    }
  }

  // 3. Check matching by official website full path or stream URL
  const lower = nameOrUrl.toLowerCase();
  for (const val of Object.values(CHANNEL_METADATA)) {
    if (val.officialWebsite) {
      const siteClean = val.officialWebsite.toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
      if (lower.includes(siteClean)) {
        return val;
      }
    }
    if (val.directHlsUrl && lower.includes(val.directHlsUrl.toLowerCase())) {
      return val;
    }
  }
  for (const val of Object.values(CHANNEL_METADATA)) {
    if (val.officialWebsite && lower.includes(val.officialWebsite.toLowerCase().replace(/^https?:\/\//, '').split('/')[0])) {
      return val;
    }
  }

  return null;
}

/**
 * Returns a live Internet logo for a channel title, or fallback monogram SVG
 */
export function getChannelLogo(channelName: string, color?: string): string {
  const meta = findFuzzyMetadata(channelName);
  if (meta?.logo) return meta.logo;
  return generateLogoUrl(channelName, color || meta?.logoColor || '#ea580c');
}

/**
 * Refresh stored channels with real internet logos if they currently use older SVG monograms or missing logos
 */
export function refreshChannelLogos(channels: Channel[]): Channel[] {
  const brokenStreamMarkers = [
    'bhoomtv.org',
    'bhoomtv.me',
    'bx-tv.com',
    'yupptv.com',
    'd1g35elx8qnif3.cloudfront.net',
    'mumt03.tangotv.in/Dsly5z3H',
    'mumt01.tangotv.in/O5aw8Zn3APPRIME',
    '2mk9qae4rwyb-hls-live.wmncdn.net',
    'siti-movies/manifest.m3u8',
    'hathway-telugu/manifest.m3u8',
    '13b5735d-52c3-4be0-853d-e0ec0127e708/manifest.m3u8',
    'F3G3YxW5g5A',
    'XmAP0Ps_kPI',
    'kYJvA5Psh_o',
    'fXvV0M9p4kE',
    '132Xv_w_0Zg',
    '35Uu61pE7aE',
    '8kY2p8W42u0',
    '5rG4n6yWj4g',
    'LSzQR-64gzg',
    'bj3m27J9bxI',
    'EEVACQQms3M',
    '3B1xbIiGejs',
    'hsNPaF8JlzU',
  ];

  return channels.map((ch) => {
    let updated = { ...ch };
    const streamUrl = ch.streamUrl || '';
    const meta = findFuzzyMetadata(updated.name) || findFuzzyMetadata(updated.originalUrl);

    const needsStreamUpgrade =
      updated.streamType === 'web' ||
      brokenStreamMarkers.some((marker) => streamUrl.includes(marker));

    if (needsStreamUpgrade && meta) {
      if (meta.directHlsUrl) {
        updated = {
          ...updated,
          streamType: 'hls',
          streamUrl: meta.directHlsUrl,
          embedUrl: meta.directHlsUrl,
          livePortalUrl: undefined,
        };
      } else if (meta.directYoutubeUrl) {
        const ytId = extractYouTubeId(meta.directYoutubeUrl);
        if (ytId) {
          updated = {
            ...updated,
            streamType: 'youtube',
            streamUrl: meta.directYoutubeUrl,
            embedUrl: `https://www.youtube.com/embed/${ytId}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1`,
            livePortalUrl: undefined,
          };
        }
      }
    }

    if (meta?.logo) {
      return {
        ...updated,
        logo: meta.logo,
      };
    }
    if (!updated.logo) {
      return {
        ...updated,
        logo: generateLogoUrl(updated.name, '#ea580c'),
      };
    }
    return updated;
  });
}

function formatChannelTitle(raw: string): string {
  if (!raw) return 'Telugu Channel';
  let title = raw.replace(/[-_]/g, ' ').trim();
  // Capitalize words
  return title
    .split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function guessCategoryFromName(title: string): Exclude<ChannelCategory, 'All' | 'Favorites'> {
  const t = title.toLowerCase();

  // 1. Kids channels priority (Wow Kidz, cartoons, kids entertainment)
  if (
    t.includes('kid') ||
    t.includes('wow') ||
    t.includes('cartoon') ||
    t.includes('pogo') ||
    t.includes('chhota bheem') ||
    t.includes('sonic') ||
    t.includes('disney') ||
    t.includes('nick') ||
    t.includes('hungama') ||
    t.includes('kushi')
  ) {
    return 'Kids';
  }

  // 2. Education channels priority (AP Govt, TS Govt, Open University, SCERT, etc.)
  if (
    t.includes('vidya') ||
    t.includes('nipuna') ||
    t.includes('tsat') ||
    t.includes('t-sat') ||
    t.includes('education') ||
    t.includes('scert') ||
    t.includes('braou') ||
    t.includes('evidya') ||
    t.includes('school') ||
    t.includes('swayam') ||
    t.includes('mana tv') ||
    t.includes('manatv') ||
    t.includes('sapnet') ||
    t.includes('edu')
  ) {
    return 'Education';
  }

  // 2. Local Cable TV Telugu channels priority (CVR, TCN, Metro, Prime9, Naaptol, Vissa, etc.)
  if (
    t.includes('cvr') ||
    t.includes('tcn') ||
    t.includes('tanuku') ||
    t.includes('prime9') ||
    t.includes('ap prime') ||
    t.includes('metro') ||
    t.includes('cable') ||
    t.includes('mahaa') ||
    t.includes('studio yuva') ||
    t.includes('express tv') ||
    t.includes('vanitha') ||
    t.includes('naaptol') ||
    t.includes('vissa')
  ) {
    return 'Cable TV';
  }

  // 3. Devotional channels
  if (
    t.includes('bakthi') ||
    t.includes('bhakthi') ||
    t.includes('svbc') ||
    t.includes('dharma') ||
    t.includes('srisila') ||
    t.includes('om') ||
    t.includes('pmc') ||
    t.includes('veda') ||
    t.includes('asta') ||
    t.includes('aastha') ||
    t.includes('hare krsna') ||
    t.includes('hare krishna') ||
    t.includes('krishna') ||
    t.includes('krsna') ||
    t.includes('sanathan') ||
    t.includes('jogulamba') ||
    t.includes('subhavaartha')
  ) {
    return 'Devotional';
  }

  // 4. Music channels
  if (
    t.includes('music') ||
    t.includes('paata') ||
    t.includes('sarigama') ||
    t.includes('raj') ||
    t.includes('musix') ||
    t.includes('josh') ||
    t.includes('beats') ||
    t.includes('aditya') ||
    t.includes('lahari')
  ) {
    return 'Music';
  }

  // 5. News channels
  if (
    t.includes('news') ||
    t.includes('tv9') ||
    t.includes('ntv') ||
    t.includes('v6') ||
    t.includes('tv5') ||
    t.includes('sakshi') ||
    t.includes('abn') ||
    t.includes('10tv') ||
    t.includes('inews') ||
    t.includes('hmtv') ||
    t.includes('swatantra') ||
    t.includes('brk') ||
    t.includes('99tv') ||
    t.includes('satya') ||
    t.includes('infocus') ||
    t.includes('chanakya') ||
    t.includes('media today') ||
    t.includes('jai bheem') ||
    t.includes('etv life') ||
    t.includes('ktv news')
  ) {
    return 'News';
  }

  // 6. Movies
  if (
    t.includes('movie') ||
    t.includes('cinema') ||
    t.includes('tolly') ||
    t.includes('superfine') ||
    t.includes('idream') ||
    t.includes('shalimar') ||
    t.includes('siti') ||
    t.includes('hathway') ||
    t.includes('talkies') ||
    t.includes('takies') ||
    t.includes('classic') ||
    (t.includes('ktv') && !t.includes('comedy'))
  ) {
    return 'Movies';
  }

  return 'Entertainment';
}

export function generateLogoUrl(name: string, color: string): string {
  // Returns SVG data URI for ultra crisp TV display
  const initials = name
    .split(' ')
    .map(w => w.charAt(0))
    .join('')
    .substring(0, 3)
    .toUpperCase();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
    <rect width="160" height="160" rx="32" fill="${color}"/>
    <circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.08"/>
    <text x="80" y="88" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="34" fill="white" text-anchor="middle" dominant-baseline="middle">${initials}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function parseM3UPlaylist(m3uText: string): Channel[] {
  const lines = m3uText.split('\n');
  const channels: Channel[] = [];
  const seenEntries = new Set<string>();
  let currentTitle = 'Telugu Live';
  let currentLogo = '';
  let count = 1;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('#EXTINF:')) {
      const commaIdx = line.indexOf(',');
      if (commaIdx > -1) {
        currentTitle = line.substring(commaIdx + 1).trim();
      }
      const logoMatch = line.match(/tvg-logo="([^"]+)"/);
      currentLogo = logoMatch ? logoMatch[1] : '';
    } else if (line.startsWith('http')) {
      if (!isSafeWebUrl(line)) continue;
      const safeTitle = sanitizeText(currentTitle) || 'Telugu Live';
      const entryKey = `${safeTitle.toLowerCase()}::${line.toLowerCase()}`;
      if (seenEntries.has(entryKey)) continue;
      seenEntries.add(entryKey);

      const meta = findFuzzyMetadata(safeTitle) || findFuzzyMetadata(line);
      const isYt = extractYouTubeId(line);
      const isHls = line.includes('.m3u8');
      const streamType = isYt ? 'youtube' : (isHls ? 'hls' : 'web');
      const category = meta?.category || guessCategoryFromName(safeTitle);
      const logoUrl = isSafeWebUrl(currentLogo)
        ? currentLogo
        : (meta?.logo || generateLogoUrl(safeTitle, meta?.logoColor || '#2563eb'));

      channels.push({
        id: `m3u-${count}-${safeTitle.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12) || 'ch'}`,
        number: count,
        name: meta?.label || safeTitle,
        originalUrl: line,
        streamType,
        streamUrl: line,
        embedUrl: isYt ? `https://www.youtube.com/embed/${isYt}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1` : line,
        officialWebsite: meta?.officialWebsite,
        category,
        logo: logoUrl,
        logoColor: meta?.logoColor || '#2563eb',
        quality: 'HD',
        isFavorite: count <= 5,
        language: 'Telugu',
        epgCurrent: meta?.epg || `${safeTitle} Live Broadcast`,
        epgNext: `${safeTitle} Telugu TV Program`,
      });
      count++;
      currentLogo = '';
    }
  }

  return channels;
}
