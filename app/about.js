function aboutYTm15() {
    const headerTitle = document.querySelector(".header-title");

    const headerBar = document.querySelector("ytm15-header-bar");

    const pageCont = document.querySelector('.page-container');
    pageCont.innerHTML = "";

    var spinner = document.querySelector(".spinner-container.full-height");
    spinner.removeAttribute("hidden");

    if (document.querySelector(".tab-bar")) {
    document.querySelector(".tab-bar").setAttribute("hidden", "");
    document.querySelector(".tab-bar").setAttribute("isChannel", "false");
    headerBar.classList.remove('has-tab-bar');
    document.querySelector(".tab-bar").innerHTML = "";
    };

    var spinner = document.querySelector(".spinner-container.full-height");
    spinner.setAttribute("hidden", "");

    headerTitle.setAttribute("aria-label", "About 2015YouTube");
    headerTitle.textContent = "About 2015YouTube";

    const page = document.createElement("page");
    page.classList.add('aboutYTm15');

    const tabContainer = document.createElement("div");
    tabContainer.classList.add('tabs-content-container');

    const tabContent = document.createElement("div");
    tabContent.classList.add('tab-content');
    tabContent.setAttribute("tab-identifier", "");

    const aboutPage = document.createElement("ytm15-about-page");

    const section = document.createElement("div");
    section.classList.add('section-list');

    const sectLazyList = document.createElement("div");
    sectLazyList.classList.add('lazy-list');
    sectLazyList.innerHTML = `
    <div class="item-section">
    <div class="lazy-list no-animation">
    <div class="about-page-heading">
YouTube Mobile 2015/YTm15<img class="ytm15-logo ytm15-img" src="YouTube Mobile 2015 Logo (with shadow).png"></img>
    </div>
    <div class="about-page-subheading">
The 2015 YouTube experience, brought back to your smart device
    </div>
    </div>
    </div>

    <div class="ap-shelf">
    <div class="ap-shelf-header">
    <h3>
What is YTm15/YouTube Mobile 2015?
    </h3>
    </div>

    <div class="ap-shelf-content">
    <div class="ap-shelf-text">YouTube Mobile 2015 (also known as YTm15) is a project of mine to rebuild the 2015 version of the interface of YouTube for mobile. The creator of YTm15 is Yacine Ghuloum.

This project has been ongoing since Feb 2024, in an effort to ensure that you can relive a nostalgic experience of what it was like to use the YouTube mobile app back in 2015. (Or just for people who want to use YT with an older look<!-- ig -->)

YTm15 is based off of version 10 of the Android YT app
<!-- The line below was previously: "Please note that YTm15 as it is in its current state is unfinished, so a lot of things you'd expect to see in something like this (e.g. channel pages, search page, playlist page, and even watchpage) are not present/built/finished in this app yet" -->
Please note YTm15 as it is right now is currently in an unfinished state, so it's expected to find bugs and missing/unfinished features/pages/stuff here and there
</div>
    </div>
    </div>

    <div class="ap-shelf">
    <div class="ap-shelf-header">
    <h3>
Stuff YTm15 makes use of
    </h3>
    </div>

    <div class="ap-shelf-content">
    <div class="ap-shelf-text">APIs:
-(formerly) Invidious API (<a href="https://docs.invidious.io/api/">https://docs.invidious.io/api/</a>) [<!-- to be replaced -->replaced by YT-API from rapidapi, this API no-longer works so it will no-longer be used]

-(formerly) YouTube Operational API (<a href="https://yt.lemnoslife.com/">https://yt.lemnoslife.com/</a>) [this API is dead so it's no-longer in use]

-YT-API from RapidAPI (credit to ytjar) (<a href="https://rapidapi.com/ytjar/api/yt-api">https://rapidapi.com/ytjar/api/yt-api</a>)

-Piped API (<a href="https://docs.piped.video/docs/api-documentation/">https://docs.piped.video/docs/api-documentation/</a>)

-Return YouTube Dislike API (<a href="https://returnyoutubedislikeapi.com/swagger/">https://returnyoutubedislikeapi.com/swagger/</a>)

Player:
-Custom-built player made just for YTm15 (uses the Invidious API) (You can use YT's embed player as a fallback by going to "player 3-square menu" > "YT iframe player", in case the YTm15 player doesn't play)
(Formely used YouTube's embed player, and Invidious' embed player before that)
<!-- Polyfills:
-Polyfill.io (<a href="https://polyfill.io/">https://polyfill.io/</a>) (this line of text was removed on 31 Aug 2024 due to polyfill.io being shut down for some reason) -->
Other JS Plugins:
-Swipe Listener (<a href="https://github.com/umanghome/swipe-listener">https://github.com/umanghome/swipe-listener</a>)
</div>
    </div>
    </div>

    <div class="ap-shelf">
    <div class="ap-shelf-header">
    <h3>
Changelog
    </h3>
    </div>

    <div class="ap-shelf-content">
    <div class="ap-shelf-text">Changelog has moved. <a href="#/about/changelog">Click here to view it</a>
    </div>
    </div>
    </div>
    <!-- <div class="item-section"> -->
    <!-- <div class="lazy-list no-animation"> -->
    <div class="about-page-bottom-title">
    <h3 class="ap-bottom-title-text">YTm15, a project to bring back YT's old mobile UI</h3>
    </div>
    <footer class="about-page-footer">
    <div class="ap-footer-content">
    <h3 class="ap-footer-text">Have any questions/issues/requests/bugs/feedback? <a href="https://github.com/ytm15/ytm15.github.io/issues">Visit our Github's issues page</a></h3>
    <h4 class="ap-footer-text small subhead" id="ap-footer-links">Links: <a href="https://ytm15.github.io/">Landing page</a> | <a href="https://github.com/ytm15/ytm15.github.io/">Github page</a></h4>
    <h4 class="ap-footer-text small subhead" id="ap-footer-copyright-and-copyleft-text">© 2015, YouTube and Google | (ↄ) 2024, Yacine's remakes</h4>
    <h4 class="ap-footer-text small subhead">Please note that YTm15 is not associated with, affiliated with, developed, approved, or endorsed by YouTube or Google!</h4>
    </div>
    </footer>
    <!-- </div> -->
    <!-- </div> -->
    `;
    section.appendChild(sectLazyList);

    const parent = document.querySelector(".page-container");
    parent.appendChild(page);
    page.appendChild(tabContainer);
    tabContainer.appendChild(tabContent);
    tabContent.appendChild(aboutPage);
    aboutPage.appendChild(section);

    var title = document.querySelector("title");
    title.textContent = 'About - 2015YouTube';

    if (window.location.hash.split("/").join(',').split("?").join(',').split(',').slice(2, 3)[0] == "changelog") {
      sectLazyList.innerHTML = `<div class="ap-shelf">
    <div class="ap-shelf-header">
    <h3>
Changelog
    </h3>
    </div>

    <div class="ap-shelf-content">
    <div class="ap-shelf-text">22 Feb 2024:
-Initial development started

15 Mar 2024:
-Initial github release

16 Mar 2024:
-Added an about page for YTm15
-Added a menu icon button next to media items
-CSS updates

20 - 21 Mar 2024:
-Started working on menus
-Made the menu button on the header work

21 - 22 Mar 2024:
-The searchpage and searchbar now gets the "query" parameter from the hash in the page URL (This was done so that the web app doesn't reload when switching from one page to the searchpage)

22 Mar 2024:
-The searchpage and searchbar now uses the "decodeURIComponent()" and "encodeURIComponent()" functions instead of "replaceAll()";
-Modified inputs' cancel buttons

23 Mar 2024:
-Slight JS changes
-YTm15 now uses a polyfill for multiple js functions older browsers might not support
-The "APIs YTm15 makes use of" section has been updated to not only list APIs, but other stuff too

30 Mar 2024:
-YT shorts' time statuses now display the actual length instead of a text saying "YT Short"
-CSS and JS tweaks
-Started working on channel pages a bit
-Added a footer to the about page (Aka this page)
-The homepage no-longer uses async functions to get data from the API it uses (This change was made to support older browsers)

31 Mar - 01 Apr 2024:
-Implemented search suggestions

02 Apr 2024:
-Now when you switch from one page to a non-existent one, the page becomes blank

04 Apr 2024:
-Media items are now rendered via the "renderMediaItem()" and "renderCompactMediaItem()" functions

06 Apr 2024:
-Started working on the searchpage
-Compact media items now have the ability to display its data based on what type of media it is (For example, if it's a video, it'll display video data, if it's a channel, it'll be channel data, if it's a playlist, you guessed it, playlist data, etc.)

07 Apr 2024:
-API data is now fetched from the "inv.tux.pizza" instance of Invidious
-Bug fixes with compact media items
-Slightly modified the menu's position in the header

08 - 09 Apr 2024:
-Implemented continuations to the search page
-CSS and JS updates
-Tweaked the player a bit
-Started working on channel pages' headers on their home tabs

11 Apr 2024:
-Added 3 more shelves to the homepage

12 Apr 2024:
-YTm15 now uses the embed player from the "invidious.private.coffee" instance of Invidious instead of the "inv.tux.pizza" one

14 Apr 2024:
-API data now no-longer gets logged to the console

18 Apr 2024:
-Finally made a banner for this page
-The about page's footer is no-longer nested within a lazy list and an item section
-YTm15 now uses the embed player from the "invidious.protokolla.fi" instance of Invidious (With DASH (Adaptive quality) and the "YouTube" player style enabled)

19 Apr 2024:
-Changed the embed player URL from "invidious.protokolla.fi" to "invidious.fi"
-Made a logo for YTm15

02 May 2024:
-YTm15 now uses YouTube's official embed player

03 - 06 May 2024:
-Finally started working on the watchpage
-The searchpage now uses "searchValueNotDecoded" for the API (this change was made to fix hashtag results on the searchpage since they weren't working before)

09 - 10 May 2024:
-Started working on the "video owner" thing for the watchpage
-The watchpage now uses the "items[0].status.license" thing from the API instead of "items[0].contentDetails.licensedContent" to detect if the video uses the "Creative Commons" license or the "YouTube" license

12 May 2024:
-Started working on the "recommended videos" thing for the watchpage

21 May 2024:
-What's a good 2015 YT mobile web-client without an.. you guessed it, ERA-ACCURATE PLAYER?! That's why I made one to finally implement into this project of mine

22 May 2024:
-Implemented the ability to use YT's iframe player as a fallback

23 May 2024:
-Pressing the retry button on errors now no-longer refresh the page entirely
-The trending page now gets the "trtype" parameter from its id
-Started working on channel pages' video page

24 May 2024:
-The header's js now uses "dataset.mode" instead of "setAttribute()" to set its dataset's mode

27 May 2024:
-Modified channel pages' refresh behavior when switching through tabs (Previously, it would show the loading animation on the middle, the tabs would disappear, and the title would become blank, then when the loading was finished, the changes in the header would be reverted and the loading thingy would disappear)

28 May 2024:
-YTm15 now makes use of a JS plugin called "swipe listener" (link can be found above), allowing for the user to swipe the player in the watchpage down for miniplayer mode, and up when in miniplayer mode to exit it

29 May 2024:
-A few slight JS updates related to the player's new swipe-ability

31 May 2024:
-The player's exit/collapse watch button is now an actual player controls button

04 - 05 Jun 2024:
-1st YTm15 summer update, Happy Summer Month Everybody! (Actual changes list is below)
-Started working on the settings page
-Added a bottom title to this page describing what YTm15 is in a short sentence

05 - 06 Jun 2024:
-YTm15 now uses the local storage API, allowing for implementation of experimental flags in the settings page
-Started working on toggle buttons
-Settings "options" have now been renamed to categories
-Added a dark theme
-Clicking the arrow next to a search suggestion now puts the text from said search suggestion into the search bar without searching for said thing
-The playlist icon is now an img icon

07 Jun 2024:
-Added a new experimental flag: WEB_CHANNELS_HEADER_NO_LEFT_MARGIN

09 Jun 2024:
-Added a new experimental flag: MENU_DISABLE_CANCEL_BUTTON
-The menus' cancel buttons are now hidden by default
-Started working on channel pages' about page

14 Jun 2024:
-Now when a shelf is empty, it'll say "This shelf is empty"
-The shelf's expand button now only shows when there's more than 3 items in the shelf's vertical list
-Changed holo menus' dark theme color from "#252525" to "#303030"

17 Jun 2024:
-Added 2 new header menu btns, one is called "Return home", which takes you back to the YTm15 app's homepage after clicking it, and the other is called "Refresh", which reloads the webpage entirely

19 Jun 2024:
-Started working on dropdown selects, sub-menus, and sections
-You can now sort videos by oldest, newest, and most-popular on channel pages

20 Jun 2024:
-Added external links to channel about pages (Only appears if the channel itself has external links in general)
-Changed the text string for the channel pages' home page
-The shorts and live pages on channels now work
-The searchbox dropdown now animates when you open and close search mode

25 Jun 2024:
-Started working on the playlist page (As of now, said page is in beta since it's not complete yet)

26 Jun 2024:
-Updated the "please note YTm15 is unfinished" text above (along with a few modifications to another text also above)

01 Jul 2024:
-1st update of July yippee! (actual updates are mentioned below)
-The videos, shorts, and live tabs are now combined into one, with the option to separate them again by enabling the newly-added "CHANNELS_SEPARATE_VIDS_SHORTS_LIVE_TABS" expflag

07 Jul 2024:
-The play button in the playlist page is now a red circle like in the actual app
-The miniplayer's min height in the "miniplayer-to-player" (beginning) and "player-to-miniplayer" (ending) animations is now 120px
-The watchpage title is now animated when opening the description
-Started working on channels' playlist pages

09 Jul 2024:
-Made it so that the videos tab on channel pages wouldn't hide itself if a channel has no videos (Disclaimer: this change only applies if the "CHANNELS_SEPARATE_VIDS_SHORTS_LIVE_TABS" expflag is disabled)

11 Jul 2024:
-(Finally) started working on channel pages' homepage, making channel pages (almost) complete

12 Jul 2024:
-Started working on the playlist page header's description

14 Jul 2024:
-The menu button is now no-longer visible for channel pages' compact channel media items

21 Jul 2024:
-Channel sub counts are now pulled from a different API, because the Invidious API's channel sub counts are always 0, regardless if said channel actually has any subs or not
-Added a channels tab to channel pages
-Fixed a bug that prevented channel pages from being reloaded when there's an error

23 Jul 2024:
-Done some slight changes to material ripples (originally tried updating them for all "has-ripple" elements to make them no-longer psuedo "::before" elements, but that failed)
-You can now click on the header of channel shelfs that feature channels to view all channels from said shelf

31 Jul 2024:
-Finally started working on comment sections (they're in beta for now)
a few hours later:
-Added channel names to comments along with like and reply counts
-Added a continuation item (spinner) to comment sections that acts as a placeholder for while it loads
-Comment sections now have continuations
-Playlist descriptions' white spaces are now pre-wrapped

01 Aug 2024:
-Now when you drag the miniplayer in the watchpage, frames of its animation play

02 Aug 2024:
-Made a dedicated page for the comment section
-Added a "view replies" button to comments with replies (will make it work soon since it currently does nothing as of this update being published)
-Added the pinned comment badge for pinned comments (will make it say the actual name of the uploader soon)

05 Aug 2024:
-Added a pivot bar which is accessible by enabling the newly-added expflag: "WEB_ENABLE_PIVOT_BAR"
-Added some more new expflags:
--"COMPACT_ITEM_LARGER_THUMBNAILS"
--"PIVOT_DISABLE_SHADOW"
--"TIMESTATUS_NEW_STYLE"
--"LIGHTER_BORDER_COLORS"

06 Aug 2024:
-Added 4 new expflags (updater's note: man, I got on a role with expflags recently, welp can't stop now):
--"HEADER_SHORTER_SIZE"
--"HEADER_WHITE_BTN_COLORS"
--"HEADER_RED_STYLE" (enabled by default)
--"PIVOT_SHORTER_SIZE"

15 Aug 2024:
-Started working on dialogs
-Made settings option menus work

16 Aug 2024:
-Added 2 new expflags:
--"DARK_THEME_HASH_COLOR" (with options)
--"SUBSCRIBE_BTN_UPPERCASE"
-Comments now support dark theme
-The watchpage now uses the "invidious.jing.rocks" instance instead of "inv.tux.pizza" (this change was done to try and get rid of the "this helps protect our community" thing that's been popping up on certain invidious instances' watchpages recently)

17 Aug 2024:
-Channel pages now use the "invidious.jing.rocks" instance in order to fix the missing banner bug

18 Aug 2024:
-Added a new expflag: "WATCH_USE_MTRL_ICONS"

20 Aug 2024:
-The player's previous and next buttons are now shown and now work (however, the previous video url gets resetted when you click on a video item)

21 Aug 2024:
-Added a left margin to the player's progress container and modified the player dialog's top border a bit
-Changed the player's play-pause button look to the material-style one
-Changed the max-height of the player's title

22 Aug 2024:
-Disabled prev and next player buttons are now grey
-Added a new expflag: "BTN_FONT_WEIGHT_500"
-Added a new option to the "DARK_THEME_HASH_COLOR" expflag: "#21"

23 Aug 2024:
-Added 2 new expflags:
--"WATCH_AUTONAV_BAR_STYLE"
--"WATCH_AUTONAV_TITLE_USE_UPNEXT"
-The watchpage now collapses into a miniplayer when going to another page

23 - 24 Aug 2024:
-Added a new expflag:
--"APP_DEMATERIALIZE_UI" (basically reverts the whole interface to the 2013 - 2014 look. as of now it's incomplete so there's alot of css that needs to be added for this expflag)

27 Aug 2024:
-Made updates to the dematerialized/2013-style css and js

30 Aug 2024:
-The back button now has the YT logo in the 2013 UI
-Added a new expflag: "DISABLE_TAB_ICONS" (recommended to enable this when using YTm15 with the 2013 UI enabled)

31 Aug 2024:
-Added 2 new expflags:
--"WATCH_ENABLE_NEW_UI" (turns the watch UI into the 2017 one)
--"WATCH_TILTE_FONT_WEIGHT_500"
-YTm15 now uses the "white-space: pre-line" css for its shelves' texts instead of using "<br>" elements for each text

01 Sep 2024:
-YTm15 now globally uses the "invidious.jing.rocks" instance instead of "inv.tux.pizza" (since the tux pizza instance got shut down)

03 Sep 2024:
-The "inv.tux.pizza" instance is back up again so YTm15 now uses it instead of the jing.rocks one (however the jing.rocks one is still used for the watchpage)
-Timestamps in video descriptions and comments now work

04 Sep 2024:
-Added a new expflag: "USE_NEW_SUBSCRIBE_ICON"

10 Sep 2024:
-the dematerialized UI for YTm15 now supports dark theme

15 Sep 2024:
-YTm15's changelog has been moved to its own separate page
-Dialogs and radio buttons now support dark theme

19 Sep 2024:
-YTm15 now uses the "inv.nadeko.net" instance for the player and watchpage instead of "invidious.jing.rocks"

04 Oct 2024:
-YTm15 now globally uses the "invidious.kornineq.de" instance instead of "inv.tux.pizza"
-Channel pages' homepage now appear for channels that don't have them
-Instead of channels now showing a spinner when switching from one channel page to another, pages now go left or right depending on where you go to

07 - 08 Nov 2024:
-Started working on replies for comments

08 Nov 2024:
-Video dates are now retrieved from the same API used for the video metadata itself
-Added some more tabs to the pivot bar (will create the actual tabs soon)
-Started working on comment simpleboxes
-Updated the background of the comment of which you are viewing replies on in the replies page to support dark theme
-The "lighter borders" flag now works with the 2013/dematerialized theme

20 Nov 2024:
-The player's dialog now has an overlay
-The player's dialog's close icon button is now a bottom text button + player dialog footer has been introduced

29 Nov 2024:
-YTm15 now uses the "invidious.nerdvpn.de" instance for the API it uses instead of "invidious.kornineq.de"

06 Dec 2024:
-Added subscriptions and account tabs on the homepage (non-pivot) (these tabs are currently placeholders, the actual ones will be created soon)
-Finally fixed the searchbox dropdown for dematerialized/2013 UI

07 Dec 2024:
-Updated the searchbox/input for dematerialized/2013 UI
-added borders to search suggestions, increased font size, and changed font color for 2013 UI

02 Jan 2025 (1st update of 2025!):
-every xmlhttprequest ytm15 makes which uses the invidious nerdvpn api now uses username password authentication and "withcredentials" (at the moment this isn't working to fix the issue with its api rn, but I'll try to figure it out soon)

03 Jan 2025:
-all "withcredentials" enabled requests now use the "setRequestHeader" method instead of "withcredentials"

04 Jan 2025:
-errors now no-longer have a bottom border on 2013 UI
-fixed the menu positioning for menu dropdowns on 2013 ui

07 Jan 2025:
-updated the css for the settings page a bit
-toggle buttons/switches are now holo-themed on the 2013 UI

08 Jan 2025:
-updated the dialog style for the 2013 UI

25 Jan 2025:
-updated errors style for 2013 UI

03 Mar 2025:
-search suggestions now work again thanks to the usage of piped api over invidious

06 Mar 2025:
-from now on, places that used invidious' API will now use YT-API from rapidapi, starting with searchpage
-switched piped API instance
-changed the no search results string

09 - 10 Mar 2025:
-fixed the player and watchpage with YT-API

19 Mar 2025:
-got to work on channel page repairs

29 - 30 Mar 2025:
-more channel page repairs have begun (home, videos, about)
-fixed searchpage issue where it wouldn't she the no results message when there are no results
-viewcount and like count in watchpage now have the "number()" function
-member shelfs on channels now exist

01 Apr 2025:
-fixed search page hashtags

04 - 05 Apr 2025:
-started working on community posts
-sort by now shows when tabs in channels are separated

07 May 2025:
-added a new expflag: LIFT_PIVOT_BAR_FOR_PHONE (thanks and credit to legoskid for the idea)

25 May 2025:
-Merged a pull request from legoskid containing 5 new expflags:
--PIVOT_SHRINK_SPACING
--PIVOT_HIDE_NOTIFICATIONS
--PIVOT_NOTIFICATIONS_IS_ACTIVITY
--APP_HELVETICA_NEUE_FONT
--APP_NEW_ERROR_SCREEN

05 - 08 Nov 2025 (First update in months. Sorry for not updating YTm15 in a while):
-Merged legoskid's "Fix stuff + Add expflags" pull request (With my own modifications) containing 10 new expflags:
--APP_CUSTOM_INVIDIOUS_URL
--APP_DONT_AUTH_TO_INVIDIOUS
--APP_NO_ANDROID_ANIMATIONS
--WEB_IOS_SPINNER
--HEADER_NO_SHADOW
--DARK_THEME_SEPERATE_BACKGROUND_COLOR
--APP_UNDERLINE_BUTTONS
--HEADER_CAST_BUTTON_AS_URL_BOX
--HEADER_CAST_ALTERNATE_ICON
--APP_STOP_TEXT_SELECTION
-More updates from the following pull request:
--The "APP_NEW_ERROR_SCREEN" expflag now looks more similar to YouTube v13
--While the video details page has been fixed, comments and the homepage should have been fixed, but as of the time of updating, the new Invidious instance "yt.omada.cafe" doesn't work

18 Dec 2025:
-Removed material ripple from setting textbox options (This was done to avoid it conflicting the textbox while editing its value)

05 Jun 2026 (1st update of 2026!):
-Removed use of the "polyfill.js" plugin

From legoskid's "Big update add alot of expflags" pull request (taken from ytm15-beta-org.github.io/app/#/about):

legoskid, 04 - 05 Dec 2025:
-Changed Invidious instance to inv.perditum.com
-Changed description for Invidious instances (kudos to Reddit user u/MalsOffical2011)

legoskid, 08 Dec 2025:
-Added expflag WATCH_UI_NO_LINES
-Changed Subscriptions icon to more accurate unrounded SVG

legoskid, 09 Dec 2025:
-Added resetting the Invidious instance via leaving the field blank

legoskid, 10 Dec 2025:
-Added expflag WATCH_COMMENT_SECTION_LEFT
-Fixed expflag WATCH_UI_NO_LINES

legoskid, 12 Dec 2025:
-Made colored icons more accurate (kudos to CIIOIIIILLLLLLLLLLLLLLLL)
-Added Download and Save icons (SVG)

legoskid, 15 Dec 2025:
-Added PNG variants of Download and Save icons
-Added expflag WATCH_DOWNLOAD_BUTTON and WATCH_SAVE_BUTTON to enable Download and Save buttons
-Changed Polyfill to Cloudflare
-Changed PNG variants of Download and Save icons to be more accurate

legoskid, 16 Dec 2025:
-Added expflag WATCH_HIDE_SUBSCRIBE_ICON

legoskid, 17 Dec 2025:
-Changed expflag PIVOT_NOTIFICATIONS_IS_ACTIVITY to PIVOT_NOTIFICATIONS_ICON_VARIANT
-Added Inbox and Shared options to expflag PIVOT_NOTIFICATIONS_ICON_VARIANT
-Added "Send feedback" tab to YTm15 settings

legoskid, 18 Dec 2025:
-Added Install YTm15 tab to YTm15 settings
-Added temporary placeholder code for Camera option to expflag HEADER_CAST_BUTTON_AS_URL_BOX

Entinty1999, 18 Dec 2025:
-Forked legoskid/ytm15.github.io to create YTm15 BETA Restored at github.com/Entinty1999/YTm15-BETA
-Temporarily hosted GitHub Pages at ytm15-beta.neocities.org

Entinty1999, 19 Dec 2025:
-Added temporary ytm15-beta.neocities.org/app URL to index.html
-Created the YTm15 BETA Organization
-Moved YTm15 BETA Restored to the YTm15 BETA Organization at github.com/YTm15-BETA-org/YTm15-BETA-org.github.io
-Changed GitHub Pages site to ytm15-beta-org.github.io to fix Neocities iFrame issues as a more permanent URL
-Changed index.html link to new URL ytm15-beta-org.github.io/app

Entinty1999, 20 Dec 2025:
-Added YTm15 BETA Restored disclaimer to readme, including site link

legoskid, 20 Dec 2025:
-Fixed underlined links even when APP_UNDERLINE_BUTTONS is disabled (YTm15 issue #57)

legoskid, 21 Dec 2025:
-Added YouTube Red logo PNGs (2017 style, recolored for dark and light theme using Paint.NET 5.1.7)
-Added Camera SVG

legoskid, 23 Dec 2025:
-Added YouTube Premium logo PNGs (pre-2024 style)

Entinty1999, 25 Dec 2025:
-Changed YTm15 branding to YTm15 BETA in A LOT of places
-Added the BETA (or something) changelog

Entinty1999, 27 Dec 2025:
-Changed more YTm15 branding to YTm15 BETA
-Fixed "Install YTm15 BETA" tab to actually give correct information on YTm15 BETA instead of regular YTm15 (e.g. correct URL etc)

legoskid, 31 Dec 2025:
-Made the YTm15 player's progress bar hitbox bigger
-Fixed playlists breaking due to expflag APP_DONT_AUTH_TO_INVIDIOUS
-Added player errors so that the player will not appear as a black square when it fails to load the video

legoskid, 1 Jan 2026:
-Added new expflag HEADER_YOUTUBE_BRANDING
-Fixed the width of the YouTube Red logo asset
-Partially fixed expflag HEADER_CAST_ALTERNATE_ICON
-Fixed playlists and comments being broken in the last update

legoskid, 6 Jan 2026:
-Changed the Download SVG to be more accurate
-Added new expflag WATCH_AUTOPLAY_SWITCH (Autoplay toggle currently does not function)
-Fixed overflow of icons on smaller devices

legoskid, 7 Jan 2026:
-Fully fixed expflag HEADER_CAST_ALTERNATE_ICON to have working Camera icon
-Added "fun fact" to expflag HEADER_NO_SHADOW

legoskid, 9 Jan 2026:
-Fixed comments section being under ytm15-video-metadata when it was intended to be under wnr-2nd-half
-Changed the description of expflag APP_CUSTOM_INVIDIOUS_URL to add additional details on CORS disablers
-Added expflags HEADER_USE_ACCOUNT_ICON and HEADER_ACCOUNT_ICON_LINK to change menu button

legoskid, 12 Jan 2026:
-Fixed a minor typo in the last update
-Reverted default Invidious URL to the original one before this Pull Request due to issues (although kept newer cors proxy)

legoskid, 13 Jan 2026:
-Made expflag HEADER_ACCOUNT_ICON_LINK affect comments section PFP too
-Added options to "SAVE" and "LOAD" YTm15 Experimental Flags config (currently a bit broken)
-Added black banner notifications (e.g. "No connection," "Back online" popup banner), currently only used for config saving/loading

legoskid, 14 Jan 2026:
-Fixed positioning of the "SAVE" and "LOAD" buttons
-"Cleaned" the settings page
-Partially added proper functionality to "SAVE" and "LOAD" buttons

legoskid, 15 Jan 2026:
-Fixed Shorts not being clickable on channel sort menu
-Changed default Invidious instance to "y.com.sb"
-Added expflag WATCH_SAVE_IS_ADD_TO

legoskid, 16 Jan 2026:
-Added expflag PIVOT_TRENDING_IS_EXPLORE (purely cosmetic, does not change "Trending" interface beyond name and icon)
-Added expflag PIVOT_LIBRARY_UPDATED_ICON

legoskid, 20 Jan 2026:
-Added black banner notifications for "No connection" and "Back online"

legoskid, 21 Jan 2026:
-Changed iOS Spinner code to be more authentic to real iOS YouTube

Entinty1999, 21 Jan 2026:
-Fixed mentions of YTm15 BETA reset to YTm15 vanilla after latest merge conflict
-Changed "Check pull request #60" to "Check YTm15 pull requests" due to legoskid's new pull request #65
-Reverted mention of YTm15 BETA in Expermental Flags tab (I plan to label BETA expflags in a future update instead)
-Changed EVEN MORE branding to YTm15 BETA
-Added experimental "eracast" branch from YTm15 Pull Request #65, currently accessible at ytm15-beta-org.github.io/eracast (PR source selector will be added later if this experiment works, currently it is unmodified and uses vanilla YTm15 branding)
-Made numerous changes to the about page, including:
--Fixed broken "What is YTm15/YouTube Mobile 2015?" header
--Fixed "copyright" years to include ALL years
--Added credit for legoskid and I to the "copyright"s
--Fixed footer links to actually go to YTm15 BETA pages
--Added credit for experimental "eracast" branch from YTm15 Pull Request #65

legoskid, 22 Jan 2026:
-Added expflag WATCH_SAVE_UPDATED_ICON (newer Material Save icon)

legoskid, 23 Jan 2026:
-Added a black banner notification for using Cast button with an empty clipboard
-Fixed newer Material Save icon to make it fit properly
-Fixed not being able to switch Cast button to older Material variant ever since the Camera icon was added
-Added functionality to the Share button
-Added assets for alternate icons in the player, including
--Newer Share icon
--Newer Add to icon
--Cast icon
-Added expflag WATCH_COLLAPSABLE_COMMENTS (currently only adds the icon, does not actually collapse the comments section)
-Made the Profile/Library tab partially load (currently only gives error about "This shelf is empty" when loaded, but no longer crashes YTm15 when loaded without Pivot Bar enabled)

Entinty1999, 26 Jan 2026:
-Refined the about page again, including the following changes:
--Moved Pull Request credits down to a special YTm15 BETA category (instead of erroneously including them in the API category)
--Fixed broken link to "eracast" Pull Request (Pull Request #65)
--Fixed broken link to Pull Request #60 for reporting bugs
-Added YTm15 BETA's about.js to ytm15-beta-org.github.io/eracast, including relevant changes
-Changed landing page (index.html) link to go to temporary "BETA Selector" page

legoskid, 27 Jan 2026:
-Added "Save" button functionality (adds video to Library page, currently very WIP, video data is "Test Video!")
-Actually labeled the Account/Library page tab title as "Library" (on RED_HEADER_STYLE)

legoskid, 28 Jan 2026:
-Fixed code typos
-Fixed cut-off Autoplay switch
-Actually implemented Collapsible Comments (2020+ comments)
-Added notification when using Save button
-Added description to expflag WATCH_SAVE_BUTTON, describing new Library functionality

legoskid, 29 Jan 2026:
-Made the Autoplay switch cut-off even less noticeable than before
-Added animation to collapsible comments

legoskid, 30 Jan 2026:
-Made Autoplay toggle actually toggle and save (Autoplay is not implemented yet though)

Yacine-Book, 30 Jan 2026:
-Made black bar toast notifications appear more accurate (CSS)

legoskid, 3 Feb 2026:
-Added more information to "share not available" notification
-Added expflag HEADER_ALWAYS_SHOW_YOUTUBE_TITLE (makes the Red Header Style always say "YouTube" rather than the tab title)
-Added further clarification to expflag APP_CUSTOM_INVIDIOUS_URL
-Added more tweaks under expflag NO_ANDROID_ANIMATIONS

legoskid, 4 Feb 2026:
-Fixed various issues with Library item positioning
-Made Library tab actually display proper details of saved videos (minus the timestamp)
-Fixed getChannelVideos continuation bug

legoskid, 6 Feb 2026:
-Added hamburger menu button (expflag HEADER_MENU_BUTTON)
-Made Subscriptions tab no longer crash YTm15 when the pivot bar is disabled
-Added Subscriptions placeholder

legoskid, 7 Feb 2026:
-Fixed critical bug where the header would not have any buttons unless HEADER_MENU_BUTTON was enabled
-Added the Subscriptions tab bar

Entinty1999, 8 Feb 2026:
-Added mirror of vanilla YTm15 (hosted at ytm15-beta-org.github.io/vanilla-mirror)
--Added YTm15 BETA changelog to the mirror, but renamed it to "Mirror changelog"
-Added colons after dates in changelog for consistency with Yacine's changelog

legoskid, 9 Feb 2026:
-Fixed "three dot" menu button being offset after HEADER_MENU_BUTTON was added
-Improved expflag HEADER_ALWAYS_SHOW_YOUTUBE_TITLE to now also use "YouTube" on the header while loading

legoskid, 10 Feb 2026:
-Added toast notification buttons for 2015 offline notification style
-Defined new expflag APP_NO_INTERNET_POPUP_NEW_STYLE (not actually functional yet)

legoskid, 11 Feb 2026:
-Added advice on self-hosting YTm15 to the README

legoskid, 12 Feb 2026:
-Replaced eval for security and compatibility reasons

Yacine-Book, 13 Feb 2026:
-Replaced all arrow call-tos with function()s for old browser support (pre-ES6 JS)

legoskid, 13 Feb 2026:
-Added "Go online" button to 2015 offline notification style
-Added "compatibility for older browsers" to README under "to-do"

Entinty1999, 14 Feb 2026:
-Updated README info (specifically to reference YTm15 BETA eracast and vanilla-mirror)

Entinty1999 (upstream), 15 Feb 2026:
-Fixed critical bug that caused an infinite loading screen

legoskid, 25 Feb 2026:
-Fixed importing/exporting expflag configs

legoskid, 27 Feb 2026:
-Removed the "This shelf is empty" notification from the Library tab
--Added a proper empty Library tab
-Expanded upon the "Install YTm15" description
-Removed the non-functional "Search" tab from the Channels layout

legoskid, 2 Mar 2026:
-Added expflag WATCH_CONDENSE_COMMENT_BUTTONS, which reduces the size of the gaps in the comments section in Landscape mode.

legoskid, 3 Mar 2026:
-Added expflag WATCH_FORMAT_LIKE_COUNTS (abbreviated like/dislike counts + comments + subscribers, like 1,000 to 1K, 1,000,000 to 1M etc)

Yacine-Book, 3 Mar 2026:
-Made the video player return the last array it detects for the thumbnail (this fixed Me at the zoo not loading)

legoskid, 5 Mar 2026:
-Added expflag APP_IOS_SYSTEM_FONT

legoskid, 10 Mar 2026:
-Added expflag WATCH_CONDENSE_COMMUNITY_POST_BUTTONS (Put likes and dislikes to left and comment button to the right, kudos to @ErikaXGH for the suggestion)

legoskid, 27 Mar 2026:
-Added "Holo" to HEADER_CAST_ALTERNATE_ICON
-Updated config saving/loading to exclude Library entries

legoskid, 10 Apr 2026:
-Begun adding comment options/report menu

legoskid, 15 Apr 2026:
-Fixed expflag WATCH_SAVE_IS_ADD_TO not working due to coding error
-Updated the "Install YTm15" tab to use less complex wording

legoskid, 17 Apr 2026:
-Continued work on comment options/report menu
-Added note to expflag WATCH_COLLAPSABLE_COMMENTS that it is currently inaccurate and will be revised later
-Added clickable badges to the "Send feedback" tab

legoskid, 24 Apr 2026:
-Added Shared icon by @CIIOIIIILLLLLLLLLLLLLLLL (not accurate yet)
-Expflag PIVOT_TRENDING_IS_EXPLORE now also changes the Trending icon on the 2015 header with the Explore one

legoskid, 5 Jun 2026:
-Fixed various typos
-Fixed colors
-Reviewed code, fixed some issues
-Fixed profile images on saved videos
-Fixed variable typos

legoskid, 7 Jun 2026:
-Made the save button no longer set variables to fix player error

legoskid, 17 Sep 2026:
-Made the Cast button slightly more accurate

legoskid, 19 Sep 2026:
-Changed the wording of the "Send feedback" page to discourage use of r/oldyoutubelayout

legoskid, 22 Sep 2026:
-Made the lifted pivot bar position more accurate

legoskid, 24 Sep 2026:
-Added a temporary fix for channels pages

legoskid, 25 Sep 2026:
-Attempted a better fix of channels pages from Yacine's code
-Made the logo-less YouTube header (with HEADER_ALWAYS_SHOW_YOUTUBE_TITLE enabled so that it shows the title) adjust to Red/Premium if toggled in expflags
-Re-worded the "Send feedback" tab once again
-Re-ordered the order of the settings tabs

legoskid, 28 Sep 2026:
-Fixed channels pages (for real this time)

legoskid, 30 Sep 2026:
-Made the Subscriptions icon more accurate

Yacine-Book, 1 Oct 2026:
-Updated community posts for dark mode

legoskid, 5 Oct 2026:
-Changed the default Invidious instance from y.com.sb to invidious.i234.cyou.

Yacine-Book, 7 Oct 2026:
-Made minor code adjustments
-Merged cors2 into main YTm15

- END OF PR CHANGELOG -

16 Nov 2026:
-Added a small notice regarding Rapid YT-API

05 Dec 2026:
-Modified the RapidAPI error notice
    </div>
    </div>
    </div>
`;
      title.textContent = 'Changelog - 2015YouTube';
      headerTitle.setAttribute("aria-label", "YTm15 Changelog");
      headerTitle.textContent = "YTm15 Changelog";
    }

    if (APP_DEMATERIALIZE_UI_expflag == "true") {
      Array.from(sectLazyList.querySelectorAll(".ap-shelf")).forEach(function(item){
      item.classList.add('card');
      });
      Array.from(sectLazyList.querySelectorAll(".about-page-bottom-title")).forEach(function(item){
      item.classList.add('card');
      });
    }
}