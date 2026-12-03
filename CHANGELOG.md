# Changelog

## [2.7.0](https://github.com/stride-coach/stride/compare/v2.6.0...v2.7.0) (2026-12-03)


### Features

* **agents:** brief specialists on what the athlete attached ([3480a96](https://github.com/stride-coach/stride/commit/3480a96166efd3a54f8324d234d71a922ac695b6))
* **coach:** align the conversation aside and composer with the board ([#740](https://github.com/stride-coach/stride/issues/740)) ([505871d](https://github.com/stride-coach/stride/commit/505871da2051de9e935e051f31ea8ac3c6737507))
* **coach:** align the empty conversation with the board ([#739](https://github.com/stride-coach/stride/issues/739)) ([da6c794](https://github.com/stride-coach/stride/commit/da6c79492fab018bd1e42bac6b4b010c93c32353)), closes [#689](https://github.com/stride-coach/stride/issues/689)
* **coach:** align the Le staff copy and layout with the board ([#741](https://github.com/stride-coach/stride/issues/741)) ([15d7e9c](https://github.com/stride-coach/stride/commit/15d7e9cff24b9698ca161c59e29a4b6141c7906c))
* **coach:** let the staff read pasted images and PDF attachments ([#724](https://github.com/stride-coach/stride/issues/724)) ([1dce7bb](https://github.com/stride-coach/stride/commit/1dce7bb55f7f99ef0aa1d108dc3ea3b50db4db2d))
* **coach:** render Markdown tables in staff messages ([#732](https://github.com/stride-coach/stride/issues/732)) ([2ba1b2f](https://github.com/stride-coach/stride/commit/2ba1b2fa239034914c79578f2ad40daae4871350)), closes [#718](https://github.com/stride-coach/stride/issues/718)
* **plan:** drag a session to another day of its week ([#721](https://github.com/stride-coach/stride/issues/721)) ([a0c49cd](https://github.com/stride-coach/stride/commit/a0c49cd52b386fd995e3dd4c6366e3ae8630d85e))


### Bug Fixes

* **ci:** stabilize the browser suite on GitHub-hosted runners ([#743](https://github.com/stride-coach/stride/issues/743)) ([fc243c9](https://github.com/stride-coach/stride/commit/fc243c97d8bcf42934b6f408ce2c67af418173d4))
* **coach:** describe back-to-back weekends only when the sessions contain them ([#738](https://github.com/stride-coach/stride/issues/738)) ([7a85a33](https://github.com/stride-coach/stride/commit/7a85a33472ab31ba714a76b5d022464d59bf74dd))
* **coach:** justify a volume cap with a computed ramp ([#737](https://github.com/stride-coach/stride/issues/737)) ([47f24ae](https://github.com/stride-coach/stride/commit/47f24ae675388cb6e3cec4a38a8eb16f758e1153))
* **e2e:** wait for the URL instead of clicking a closed menu again ([#730](https://github.com/stride-coach/stride/issues/730)) ([f9f9dbc](https://github.com/stride-coach/stride/commit/f9f9dbc72149854c74bd294a9c7ecddd2bfb8919))
* **plan:** match an activity only to a session on its own day ([#726](https://github.com/stride-coach/stride/issues/726)) ([aec29c3](https://github.com/stride-coach/stride/commit/aec29c3ee9f38966b7667a5c711a3884f97a274f))
* **plan:** never mark a session replaced by another sport automatically ([#728](https://github.com/stride-coach/stride/issues/728)) ([9ec0d99](https://github.com/stride-coach/stride/commit/9ec0d992781fb0a114bf3d23ec07ba13c6fe0289)), closes [#727](https://github.com/stride-coach/stride/issues/727)
* **plans:** apply non-overlapping proposals instead of marking them stale ([#735](https://github.com/stride-coach/stride/issues/735)) ([912f7c9](https://github.com/stride-coach/stride/commit/912f7c9b239093713923eb578b8901a2eb6bec06))
* **plans:** give the agents the validator's reference weekly volume ([#736](https://github.com/stride-coach/stride/issues/736)) ([f71b29b](https://github.com/stride-coach/stride/commit/f71b29b50b85bbac77e9a0f8dd80625c41eeeba3))
* **plans:** keep the race session's distance and D+ in sync with the race ([#731](https://github.com/stride-coach/stride/issues/731)) ([7c0aebf](https://github.com/stride-coach/stride/commit/7c0aebf8e729e0908ee7370cb26eddcf0747273b)), closes [#714](https://github.com/stride-coach/stride/issues/714)
* **plans:** stop flat laps from outranking a fresher Garmin lactate threshold ([#729](https://github.com/stride-coach/stride/issues/729)) ([52778b4](https://github.com/stride-coach/stride/commit/52778b419984c76eb8909ae6068259ae7a939812)), closes [#713](https://github.com/stride-coach/stride/issues/713)
* **races:** align the add-race copy and spacing with the board ([#733](https://github.com/stride-coach/stride/issues/733)) ([da35e51](https://github.com/stride-coach/stride/commit/da35e51ff0a7a9debf2d839d968b27e63382b64d))

## [2.6.0](https://github.com/stride-coach/stride/compare/v2.5.0...v2.6.0) (2026-11-19)


### Features

* **activities:** add the right column to the activity list ([#701](https://github.com/stride-coach/stride/issues/701)) ([a91a7f2](https://github.com/stride-coach/stride/commit/a91a7f2fadc5bee4d193e478be521c88382f3598)), closes [#700](https://github.com/stride-coach/stride/issues/700)
* **coach:** observed facts and facts recorded by the staff ([#647](https://github.com/stride-coach/stride/issues/647)) ([2cc2fb8](https://github.com/stride-coach/stride/commit/2cc2fb89aeb27403f0a85a99fb6c203b6cf1f282))
* **coach:** record who led a proposal and whether the athlete asked for it ([#651](https://github.com/stride-coach/stride/issues/651)) ([637d453](https://github.com/stride-coach/stride/commit/637d453d2fa4f284f87accdfca0f3dea9f13d747))
* **coach:** show decision outcomes, modified proposals and race decisions ([#650](https://github.com/stride-coach/stride/issues/650)) ([11e9297](https://github.com/stride-coach/stride/commit/11e92974de4d8b9f1b782ce266bc5eb56ed9a375))
* **design:** add the race token and use it for race time in the program chart ([01acc16](https://github.com/stride-coach/stride/commit/01acc16821ac7e13d8eab03f8bd703ee4aba0521))
* **gear:** replace a worn pair with a fresh one at 0 km ([#706](https://github.com/stride-coach/stride/issues/706)) ([7dabe7d](https://github.com/stride-coach/stride/commit/7dabe7db0660e458a894205ea61b55f7ee50f6fd))
* **plan:** align completed session panels with the board ([#659](https://github.com/stride-coach/stride/issues/659)) ([#666](https://github.com/stride-coach/stride/issues/666)) ([dfad069](https://github.com/stride-coach/stride/commit/dfad069e79b4691a3e860cc2d77fc75d5d87c325))
* **plan:** align past seasons with the board ([#657](https://github.com/stride-coach/stride/issues/657)) ([#664](https://github.com/stride-coach/stride/issues/664)) ([18db8d3](https://github.com/stride-coach/stride/commit/18db8d33972e6fd9716f9ae1acd57f6ee556c285))
* **plan:** align Plan · Calendrier with the board ([#655](https://github.com/stride-coach/stride/issues/655)) ([#662](https://github.com/stride-coach/stride/issues/662)) ([cf00e34](https://github.com/stride-coach/stride/commit/cf00e34b514d57736c7337593d7bd1cbcc600bcf))
* **plan:** align Plan · Historique with the board ([#656](https://github.com/stride-coach/stride/issues/656)) ([#663](https://github.com/stride-coach/stride/issues/663)) ([35795ad](https://github.com/stride-coach/stride/commit/35795ad312be09fd3627e3f8fee6c59ccf4188b5))
* **plan:** align Plan · Programme with the board ([#654](https://github.com/stride-coach/stride/issues/654)) ([#661](https://github.com/stride-coach/stride/issues/661)) ([4cdea9e](https://github.com/stride-coach/stride/commit/4cdea9e8fd7b08d6d5479021eeb8dee1fceebe2a))
* **plan:** align planned session panels with the board ([#658](https://github.com/stride-coach/stride/issues/658)) ([#665](https://github.com/stride-coach/stride/issues/665)) ([ebe670f](https://github.com/stride-coach/stride/commit/ebe670f64ff46d19895131834e0ba1a9026a8133))
* **plan:** align the proposal review with the board ([#660](https://github.com/stride-coach/stride/issues/660)) ([#667](https://github.com/stride-coach/stride/issues/667)) ([7571835](https://github.com/stride-coach/stride/commit/75718358c7c2b26dae366db12bc9cd2216ab2967))
* **plan:** show planned time and distance on each program week ([#668](https://github.com/stride-coach/stride/issues/668)) ([01cc269](https://github.com/stride-coach/stride/commit/01cc269c29482e9422ec80f7d1579a5d46ae75b5))
* **plan:** show the program week as day cards ([#696](https://github.com/stride-coach/stride/issues/696)) ([dc6e1bf](https://github.com/stride-coach/stride/commit/dc6e1bf14f6e51f466a5dd8e898cb2c642ec6560))
* **plan:** show the week as scrolling day cards on every screen size ([#698](https://github.com/stride-coach/stride/issues/698)) ([9b4a02b](https://github.com/stride-coach/stride/commit/9b4a02b9793746ee919bba9dd43e53a19ecea7ac))
* **plans:** validate the placement of heavy strength sessions ([#645](https://github.com/stride-coach/stride/issues/645)) ([3361fc3](https://github.com/stride-coach/stride/commit/3361fc330a47bbef6716a510db16ce3a679aee6c)), closes [#642](https://github.com/stride-coach/stride/issues/642)
* **races:** flag calendar gaps missed by a few days as tight ([#712](https://github.com/stride-coach/stride/issues/712)) ([d6e4644](https://github.com/stride-coach/stride/commit/d6e464442f77215a845ed4a2a8840d73ebe37f69))
* **races:** size a Préparation race's recovery against its main objective ([#711](https://github.com/stride-coach/stride/issues/711)) ([7a9b0bc](https://github.com/stride-coach/stride/commit/7a9b0bc6bd75b2824d690548145f8ee799af05ba))
* **today:** align the context rail with the V2 board ([#652](https://github.com/stride-coach/stride/issues/652)) ([#653](https://github.com/stride-coach/stride/issues/653)) ([e4c4b38](https://github.com/stride-coach/stride/commit/e4c4b38e42b729312d0793645c7a47bd8dd8548a))
* **today:** align the page header and shell with the board ([#704](https://github.com/stride-coach/stride/issues/704)) ([12ebdf8](https://github.com/stride-coach/stride/commit/12ebdf807154707219610746bc330abe5c77fa6c)), closes [#669](https://github.com/stride-coach/stride/issues/669)


### Bug Fixes

* **activities:** add the right column to the list skeleton ([#702](https://github.com/stride-coach/stride/issues/702)) ([2293232](https://github.com/stride-coach/stride/commit/2293232c36b3a7f60c898e8c4c344c690f0094f4))
* **ci:** restore a green main ([#699](https://github.com/stride-coach/stride/issues/699)) ([9d51bb1](https://github.com/stride-coach/stride/commit/9d51bb195b06dceaeb301b3932d6ba6e79964ebc))
* **coach:** align the memory origin legend with the board ([#692](https://github.com/stride-coach/stride/issues/692)) ([#694](https://github.com/stride-coach/stride/issues/694)) ([b01da03](https://github.com/stride-coach/stride/commit/b01da036aef84701183e83ec1e0102b742756f8a))
* **coach:** keep the Sports Director off volume and recovery-as-limit wording ([#710](https://github.com/stride-coach/stride/issues/710)) ([2208209](https://github.com/stride-coach/stride/commit/22082091005939619934f15025181ff7019b2ac7))
* **plan:** include the race in the program chart bars and drop the duplicate race mark ([5349208](https://github.com/stride-coach/stride/commit/5349208b538df1827f0c8d45555d54bdbf54979c))
* **plan:** keep the quality share on top of the program chart bars ([21a18e2](https://github.com/stride-coach/stride/commit/21a18e25b30eae48925eb65472a06f6176c62658))
* **today:** keep session decisions and step link on one row ([a2229bd](https://github.com/stride-coach/stride/commit/a2229bd37e233005e06be8a448d6e2a9f279caf1))
* **today:** put the shoe chip on the decision row and widen the move menu ([b60b354](https://github.com/stride-coach/stride/commit/b60b3541df4ea25ba128cc2b313c3536b3409427))
* **today:** show the latest activity detail on its own line in the rail ([c2b0576](https://github.com/stride-coach/stride/commit/c2b0576d1fda99ff93d9c907e711d26f43fd610f))

## [2.5.0](https://github.com/stride-coach/stride/compare/v2.4.0...v2.5.0) (2026-11-17)


### Features

* **coach:** add Ce que je sais de toi with add, correct, forget and clear all ([#638](https://github.com/stride-coach/stride/issues/638)) ([1278773](https://github.com/stride-coach/stride/commit/12787731436b84c8c3c725cc83048a6c0ebe9a06))
* **coach:** ask the staff in place from any screen with ⌘J ([#630](https://github.com/stride-coach/stride/issues/630)) ([d99b9c4](https://github.com/stride-coach/stride/commit/d99b9c44a514a58c3fe2b2317d8dee6bc9eafe72))
* **coach:** composer rules, stop, queued sends and empty conversation ([#626](https://github.com/stride-coach/stride/issues/626)) ([362b7a4](https://github.com/stride-coach/stride/commit/362b7a475c6b6184fbbe61805bfac72bd35ec1be))
* **coach:** context menu with health data and files, topic and aside details ([#633](https://github.com/stride-coach/stride/issues/633)) ([52e97b3](https://github.com/stride-coach/stride/commit/52e97b3dca842ab3657e6401b81ddb48d1371278))
* **coach:** copy, read and correct a staff message from the thread ([#637](https://github.com/stride-coach/stride/issues/637)) ([53c7d04](https://github.com/stride-coach/stride/commit/53c7d0439bda07f80bf256ba0ad498f86deeea44))
* **coach:** decide proposals, revise answers and keep failed messages in the thread ([#627](https://github.com/stride-coach/stride/issues/627)) ([9bb25d3](https://github.com/stride-coach/stride/commit/9bb25d390ef3bc78ca2e3f417ddb3fc4d35566f1))
* **coach:** decisions log tab with detail sheet and 30-day counts ([#631](https://github.com/stride-coach/stride/issues/631)) ([85c0c61](https://github.com/stride-coach/stride/commit/85c0c61295c2b4812a8472cd59b1cf87a574ad08))
* **coach:** load older messages, mark unread and return to the bottom of the thread ([#636](https://github.com/stride-coach/stride/issues/636)) ([61f2d8a](https://github.com/stride-coach/stride/commit/61f2d8a5f593a6343a35e931891b696f68bc8beb))
* **coach:** rich staff replies with data cards, choices, links and proposed replies ([#629](https://github.com/stride-coach/stride/issues/629)) ([568cc08](https://github.com/stride-coach/stride/commit/568cc088075796068537e048cb14631beed3bf88))
* **coach:** show the write step and notify when a long reply is ready ([#632](https://github.com/stride-coach/stride/issues/632)) ([7ae3603](https://github.com/stride-coach/stride/commit/7ae3603614095d8bab85382e52fccd6c6ca6177e))
* **coach:** show the write step and notify when a long reply is ready ([#632](https://github.com/stride-coach/stride/issues/632)) ([e4c748e](https://github.com/stride-coach/stride/commit/e4c748e76be6c28b462d327947bbe86f0a8b6fa7))
* **plans:** distinguish heavy and running-specific strength sessions ([#639](https://github.com/stride-coach/stride/issues/639)) ([cc02ecd](https://github.com/stride-coach/stride/commit/cc02ecde2fd798884cc13d98d0d75a85edbe4ffc))
* **today:** lead with the week and keep today's session below it ([#628](https://github.com/stride-coach/stride/issues/628)) ([ea7e4fc](https://github.com/stride-coach/stride/commit/ea7e4fc5d3d6e6f0a211b812f75fc86df24b1ca6))


### Bug Fixes

* **ci:** repair the specs left stale on main by [#628](https://github.com/stride-coach/stride/issues/628) and [#629](https://github.com/stride-coach/stride/issues/629) ([#634](https://github.com/stride-coach/stride/issues/634)) ([1937834](https://github.com/stride-coach/stride/commit/193783421d8d2be5e4e5f4c9642119cb2a7f764f))
* **settings:** allow running on all seven days of the week ([#616](https://github.com/stride-coach/stride/issues/616)) ([abc80ea](https://github.com/stride-coach/stride/commit/abc80ea586207abcf568e7301cf215ac33448fb2))

## [2.4.0](https://github.com/stride-coach/stride/compare/v2.3.0...v2.4.0) (2026-11-15)


### Features

* **app-shell:** answer the daily check-in from the sidebar ([#610](https://github.com/stride-coach/stride/issues/610)) ([9e20198](https://github.com/stride-coach/stride/commit/9e20198a0b92ce9fa7e273e39ad1a4fadc9fff55))
* **app-shell:** ask the coach about the screen from the top bar with ⌘J ([#609](https://github.com/stride-coach/stride/issues/609)) ([42fe5a4](https://github.com/stride-coach/stride/commit/42fe5a48eaeeb908a09b60ec76c344f7447401af))
* **coaching:** show the felt sleep to the staff in health reports ([#611](https://github.com/stride-coach/stride/issues/611)) ([d5e3347](https://github.com/stride-coach/stride/commit/d5e334749b2e37b6b03c19878b21dd0cdf4210b9))
* **today:** switch between the day and the week ([#606](https://github.com/stride-coach/stride/issues/606)) ([fd3745b](https://github.com/stride-coach/stride/commit/fd3745b1dfa36e22d351993ec06ce6844097b714))

## [2.3.0](https://github.com/stride-coach/stride/compare/v2.2.0...v2.3.0) (2026-11-14)


### Features

* **app-shell:** float the mobile tab bar ([#604](https://github.com/stride-coach/stride/issues/604)) ([f8ded85](https://github.com/stride-coach/stride/commit/f8ded850bc9c58a25057f3b592b21b2145d4a016))
* **races:** add a race with its GPX and the artboard form details ([#598](https://github.com/stride-coach/stride/issues/598)) ([ba10899](https://github.com/stride-coach/stride/commit/ba1089959b49d23cbcb650225ac63b968e0b94ba))
* **races:** after-race page on its plan ([#584](https://github.com/stride-coach/stride/issues/584)) ([4732d49](https://github.com/stride-coach/stride/commit/4732d49827ab9d958ad6e46f42b606701e97a119))
* **races:** compact race header, plan reading and a titled map card ([#576](https://github.com/stride-coach/stride/issues/576)) ([03240b1](https://github.com/stride-coach/stride/commit/03240b14974cf4b1f11409e3057248e9e242de69))
* **races:** compare two editions with what changed and the conditions ([#587](https://github.com/stride-coach/stride/issues/587)) ([7a7784a](https://github.com/stride-coach/stride/commit/7a7784a80061c0ff2a745a47239754f0eb1e0d9f))
* **races:** crew view to its artboard ([#588](https://github.com/stride-coach/stride/issues/588)) ([605811a](https://github.com/stride-coach/stride/commit/605811a647b8e08d7478a98f2bf71e1b2e924c13))
* **races:** custom scenarios and plan B ([#583](https://github.com/stride-coach/stride/issues/583)) ([a6b8d9a](https://github.com/stride-coach/stride/commit/a6b8d9a503357af9beebceb46940a47ea261c42f))
* **races:** freeze the race week weather and signal forecast changes ([#597](https://github.com/stride-coach/stride/issues/597)) ([74cb0bb](https://github.com/stride-coach/stride/commit/74cb0bba2921b6e5e121b5ec56bb2fc41a803c35))
* **races:** full hour-by-hour fueling chart and section cards ([#579](https://github.com/stride-coach/stride/issues/579)) ([5ca124b](https://github.com/stride-coach/stride/commit/5ca124b130211bbb2e9bd051b095e01538435fab))
* **races:** keep after-race lessons for the next preparation ([#585](https://github.com/stride-coach/stride/issues/585)) ([a9c158d](https://github.com/stride-coach/stride/commit/a9c158d7f040c06af14a019b733d6a2d1cd61ffe))
* **races:** open the race-day view offline and sync its check-ins ([#602](https://github.com/stride-coach/stride/issues/602)) ([7326773](https://github.com/stride-coach/stride/commit/7326773b154d8083e0effeb0a534c27d989de1b1))
* **races:** plan layout, mobile roadbook cards and a full-screen map with lanes ([#578](https://github.com/stride-coach/stride/issues/578)) ([61d2e7b](https://github.com/stride-coach/stride/commit/61d2e7bc6f91ffe9ab18d333b8553a6da5b33262))
* **races:** race-day view with aid-station check-ins ([#599](https://github.com/stride-coach/stride/issues/599)) ([fdf3666](https://github.com/stride-coach/stride/commit/fdf3666277a88ea61a453c2c343e2b995cb6d810))
* **races:** read the climbs and the weather on the shared race axis ([#575](https://github.com/stride-coach/stride/issues/575)) ([42ac198](https://github.com/stride-coach/stride/commit/42ac198c0bfa4f6453a7a0bca5bf23eb2b43693a))
* **races:** read the race along labelled lanes with a waypoint header ([#571](https://github.com/stride-coach/stride/issues/571)) ([23adf7d](https://github.com/stride-coach/stride/commit/23adf7de00a65250956f595388c36cae28d88d24))
* **races:** redo a race with its course, fueling and gear ([#586](https://github.com/stride-coach/stride/issues/586)) ([8ad3e4d](https://github.com/stride-coach/stride/commit/8ad3e4d7a27835e120604940357a7fd893356e90))
* **races:** replace the course from a dialog with the artboard table ([#591](https://github.com/stride-coach/stride/issues/591)) ([9407eb3](https://github.com/stride-coach/stride/commit/9407eb3629dc48d6721509ab624967226c69e1e2))
* **races:** season page with season tabs and stacked mobile view ([#592](https://github.com/stride-coach/stride/issues/592)) ([5106d5d](https://github.com/stride-coach/stride/commit/5106d5daf8b01c5abd2122401837efc3f8b81cff))
* **races:** signal rain and the fueling cap on the race plan ([#596](https://github.com/stride-coach/stride/issues/596)) ([51efe52](https://github.com/stride-coach/stride/commit/51efe528623f243e0c6003d61c3c294755917643))
* **races:** tenability, carbs status and evidence on scenario cards ([#582](https://github.com/stride-coach/stride/issues/582)) ([294a686](https://github.com/stride-coach/stride/commit/294a686715ba9ff95fdd7a67f9bf09f208a6489a))
* **races:** waypoint editor with the artboard types and services ([#589](https://github.com/stride-coach/stride/issues/589)) ([1aa1229](https://github.com/stride-coach/stride/commit/1aa122920e484e78b2f001a15075e5dcfd35ef04))
* **races:** weekly programme chart and key session purposes in Préparation ([#581](https://github.com/stride-coach/stride/issues/581)) ([402f0ee](https://github.com/stride-coach/stride/commit/402f0ee5d322a2cd12c29d4bc18b1e8ec2fa77b7))
* **races:** what you wear along the race as a full timeline ([#580](https://github.com/stride-coach/stride/issues/580)) ([989dc9e](https://github.com/stride-coach/stride/commit/989dc9ec33e5881ece797cb083b60fe90533a8a2))
* **races:** zoom, pin and explore the race lanes ([#572](https://github.com/stride-coach/stride/issues/572)) ([9f1b242](https://github.com/stride-coach/stride/commit/9f1b24211665750e75c29b05880bdaec4fe58c0c))
* **search:** global search across sessions, races and activities (⌘K) ([#553](https://github.com/stride-coach/stride/issues/553)) ([9520ac1](https://github.com/stride-coach/stride/commit/9520ac1ab9f104b64c85762a3789c67adf7dd208))


### Bug Fixes

* **app-shell:** keep scrolled-to and focused content above the tab bar ([#605](https://github.com/stride-coach/stride/issues/605)) ([3c470b2](https://github.com/stride-coach/stride/commit/3c470b2aeb46977ebb3d82f4455df661bfc49a25))
* **plan:** align week row columns whatever the session status ([#593](https://github.com/stride-coach/stride/issues/593)) ([37116ff](https://github.com/stride-coach/stride/commit/37116ff0ad49a7ffc134f70985b2a27c1843eb8b))
* **progress:** read Garmin race predictions marked partial ([#595](https://github.com/stride-coach/stride/issues/595)) ([998cb6f](https://github.com/stride-coach/stride/commit/998cb6fce1cd2e0fa724d7d6a8b7d0d087fd9a40))
* **pwa:** cover the top edge so iOS stops blurring the installed app ([#603](https://github.com/stride-coach/stride/issues/603)) ([fdd1157](https://github.com/stride-coach/stride/commit/fdd11571eb9aaa79d37fbb15cb717d340520bfc7))
* **pwa:** use the default iOS status bar to drop the top haze ([#600](https://github.com/stride-coach/stride/issues/600)) ([fadbf7a](https://github.com/stride-coach/stride/commit/fadbf7a21a205274dc32d7f605063737bb7e4b09))
* **races:** bring the season screen back to its artboard ([#594](https://github.com/stride-coach/stride/issues/594)) ([9942ece](https://github.com/stride-coach/stride/commit/9942eced15b7a6d65c5314120307df72a1cc64a9))
* **races:** keep the map cursor detail above waypoints and hide it when idle ([#590](https://github.com/stride-coach/stride/issues/590)) ([6676c3f](https://github.com/stride-coach/stride/commit/6676c3f1d515ea57eaefefe0f1b08086de91d7e1))
* **races:** keep the season list readable and the mobile title clear ([#569](https://github.com/stride-coach/stride/issues/569)) ([4284f02](https://github.com/stride-coach/stride/commit/4284f025ab5d770127a91c77c504eae6633d5094))

## [2.2.0](https://github.com/stride-coach/stride/compare/v2.1.0...v2.2.0) (2026-11-13)


### Features

* **loading:** fade content in over the skeleton it replaces ([#491](https://github.com/stride-coach/stride/issues/491)) ([f0db1c4](https://github.com/stride-coach/stride/commit/f0db1c4c558ad70ca6b532461510c4499debfbb6))
* **plans:** gather an A race's preparation across archived and active plans ([#487](https://github.com/stride-coach/stride/issues/487)) ([c672170](https://github.com/stride-coach/stride/commit/c6721702bbad3d85304892f85449167f84791e24))
* **plan:** show a replaced plan's season weeks in the calendar ([#493](https://github.com/stride-coach/stride/issues/493)) ([a8cd86a](https://github.com/stride-coach/stride/commit/a8cd86a0e67ebae26ca157de11e1950331222579))
* **plan:** show the plan as a month calendar ([#488](https://github.com/stride-coach/stride/issues/488)) ([b0453a1](https://github.com/stride-coach/stride/commit/b0453a1d57d5bab08ecbaa88e4a4b0b2b18893d8))
* **plan:** slide the session panel in and keep its row highlighted ([#492](https://github.com/stride-coach/stride/issues/492)) ([6b7a148](https://github.com/stride-coach/stride/commit/6b7a14824e29e115b89a7122962597a95c2f458d))
* **races:** add the Assistance view and a printable crew sheet ([#544](https://github.com/stride-coach/stride/issues/544)) ([de5a8b4](https://github.com/stride-coach/stride/commit/de5a8b41591afd1d29370b405ca6ee87af0da4b3))
* **races:** add, edit and remove races from Courses ([#514](https://github.com/stride-coach/stride/issues/514)) ([60a52d3](https://github.com/stride-coach/stride/commit/60a52d319e28dc35a15d2b9e0da15385fe687881))
* **races:** alert on a threatened cutoff with three remedies ([#538](https://github.com/stride-coach/stride/issues/538)) ([3df71d4](https://github.com/stride-coach/stride/commit/3df71d4b44f4a3bd684e8774067466c80df68f53))
* **races:** ask the coach for a new race's effect on the plan ([#534](https://github.com/stride-coach/stride/issues/534)) ([032ad2d](https://github.com/stride-coach/stride/commit/032ad2de1592d97152bd5710018abfb1dca43c9f))
* **races:** cap the race fueling at the carbs validated in training ([#537](https://github.com/stride-coach/stride/issues/537)) ([87aef74](https://github.com/stride-coach/stride/commit/87aef7489991bead855c1cfba0777d773f538850))
* **races:** compare prudent, target and ambitious scenarios ([#526](https://github.com/stride-coach/stride/issues/526)) ([c6872ce](https://github.com/stride-coach/stride/commit/c6872cee4e3df6d4c81c59011afef4431f332300))
* **races:** compare two editions of a race and add the next one ([#533](https://github.com/stride-coach/stride/issues/533)) ([80265e0](https://github.com/stride-coach/stride/commit/80265e095eb7cf58b4de1075b088948bf63c2fed))
* **races:** edit waypoints from a table beside the map ([#542](https://github.com/stride-coach/stride/issues/542)) ([e7cfcd5](https://github.com/stride-coach/stride/commit/e7cfcd5364356f6a6b26932d9adecaa10430a334))
* **races:** keep a race's location, poles, expectation and things to test ([#535](https://github.com/stride-coach/stride/issues/535)) ([47d007c](https://github.com/stride-coach/stride/commit/47d007c96f2e5ad2aee2436291d2039f2f1578cc))
* **races:** keep a readable history of the race simulation settings ([#536](https://github.com/stride-coach/stride/issues/536)) ([b881035](https://github.com/stride-coach/stride/commit/b8810352933186ea44f8bc7fac181d3b06bff732))
* **races:** organise the race around five V2 tabs ([#517](https://github.com/stride-coach/stride/issues/517)) ([caaaa9e](https://github.com/stride-coach/stride/commit/caaaa9eb0cddf1404ff3b69bbd6e0940dc32c73f))
* **races:** plan a race without a course from the announced distance ([#540](https://github.com/stride-coach/stride/issues/540)) ([2a28061](https://github.com/stride-coach/stride/commit/2a28061ac1e542c648e5d8a794bb9a38035700bf))
* **races:** read the climbs and the walking threshold in a Côtes view ([#524](https://github.com/stride-coach/stride/issues/524)) ([abc6140](https://github.com/stride-coach/stride/commit/abc6140585ca52b6605d415c38180869cd09a188))
* **races:** read the race against the plan in an Après-course tab ([#532](https://github.com/stride-coach/stride/issues/532)) ([2c9e58c](https://github.com/stride-coach/stride/commit/2c9e58cb5612d30eea65ace75bd0718c320c2e44))
* **races:** read the race fueling hour by hour and section by section ([#529](https://github.com/stride-coach/stride/issues/529)) ([e58800c](https://github.com/stride-coach/stride/commit/e58800c79d38900228ba3fa8581ba82e24a0cff3))
* **races:** read the race plan along one axis with a shared cursor ([#518](https://github.com/stride-coach/stride/issues/518)) ([c02d604](https://github.com/stride-coach/stride/commit/c02d60463f6776ca2de4b9237387a33e0a3c6b05))
* **races:** read the weather at the athlete's passage in a Météo view ([#525](https://github.com/stride-coach/stride/issues/525)) ([2feccc3](https://github.com/stride-coach/stride/commit/2feccc39e0723b93dcba9f492ad960d4d47c80b9))
* **races:** rebuild the season page on the V2 artboards ([#516](https://github.com/stride-coach/stride/issues/516)) ([87ec195](https://github.com/stride-coach/stride/commit/87ec1950a2407ba47600d27a3c5f25ab48adca74))
* **races:** review a course replacement before applying it ([#539](https://github.com/stride-coach/stride/issues/539)) ([4995063](https://github.com/stride-coach/stride/commit/4995063356db3c6ae1910caf509613221c5102a3))
* **races:** share the crew points through a secret link ([#545](https://github.com/stride-coach/stride/issues/545)) ([6f790b6](https://github.com/stride-coach/stride/commit/6f790b6e46569f0774aab7798a4a272066072869))
* **races:** show the road to the race in Préparation ([#531](https://github.com/stride-coach/stride/issues/531)) ([586795c](https://github.com/stride-coach/stride/commit/586795c64fedfe69e021d1a7a38c395988481ff0))
* **races:** show what the athlete wears along the race ([#530](https://github.com/stride-coach/stride/issues/530)) ([90c7493](https://github.com/stride-coach/stride/commit/90c7493abe3a08a3d22c8d2245a496a91e2ad2ba))
* **races:** take the plan along to the watch and on paper ([#543](https://github.com/stride-coach/stride/issues/543)) ([2d2ef94](https://github.com/stride-coach/stride/commit/2d2ef9430b2bcfe81b212fb5450fdc6d0a80e777))
* **races:** tune the race simulation from the plan de course ([#520](https://github.com/stride-coach/stride/issues/520)) ([9350b96](https://github.com/stride-coach/stride/commit/9350b9611d5d7f38560bb749dd87403dc0fb2321))


### Bug Fixes

* **races:** keep the axis cursor when the weather arrives ([#548](https://github.com/stride-coach/stride/issues/548)) ([40864ef](https://github.com/stride-coach/stride/commit/40864efe85384a28c466b8b1a1e0d2944b493e97)), closes [#515](https://github.com/stride-coach/stride/issues/515)

## [2.1.0](https://github.com/stride-coach/stride/compare/v2.0.1...v2.1.0) (2026-11-11)


### Features

* **design:** draw the load chart once on first display ([#479](https://github.com/stride-coach/stride/issues/479)) ([baef1ff](https://github.com/stride-coach/stride/commit/baef1ff6e63d683c5afb890ae1652d9785480859))
* **design:** let the relief breathe and quicken while Stride works ([#476](https://github.com/stride-coach/stride/issues/476)) ([672284a](https://github.com/stride-coach/stride/commit/672284a8761cfa23485e3f69992aead5ee521996))
* **design:** slide range points into place and count key figures up ([#478](https://github.com/stride-coach/stride/issues/478)) ([3927b54](https://github.com/stride-coach/stride/commit/3927b546315535d148456e92adaab6ca8b9a5257))
* **today:** accept, keep or move today's session from Aujourd'hui ([#481](https://github.com/stride-coach/stride/issues/481)) ([484d199](https://github.com/stride-coach/stride/commit/484d199eff158a2cf7eb1123a05c3dc9e1b2a7c7))
* **today:** show the planned session while the Coach waits for the night's data ([#480](https://github.com/stride-coach/stride/issues/480)) ([b56a453](https://github.com/stride-coach/stride/commit/b56a453ef478d777a5891753300d5eaa27184692))


### Bug Fixes

* **races:** compute the course elevation gain without flattening short climbs ([#484](https://github.com/stride-coach/stride/issues/484)) ([0f319d8](https://github.com/stride-coach/stride/commit/0f319d8c984663aa574c19c941bb6d8742918a52)), closes [#483](https://github.com/stride-coach/stride/issues/483)
* **races:** skip the recorded gain backfill when Garmin activities are absent ([#485](https://github.com/stride-coach/stride/issues/485)) ([2e36f1a](https://github.com/stride-coach/stride/commit/2e36f1acf86004b5ddfb67cc1fbf8758c83a0cc8)), closes [#483](https://github.com/stride-coach/stride/issues/483)
* **today:** move today's session without losing coach proposals or notifying ([#482](https://github.com/stride-coach/stride/issues/482)) ([a62438d](https://github.com/stride-coach/stride/commit/a62438d0ee70427ea63c6b05b87a1355d1efb517))

## [2.0.1](https://github.com/stride-coach/stride/compare/v2.0.0...v2.0.1) (2026-11-11)


### Bug Fixes

* **plans:** end a season with its A race week when another A race follows ([#469](https://github.com/stride-coach/stride/issues/469)) ([d725491](https://github.com/stride-coach/stride/commit/d725491044d9fcbf888a27d5445b1b60310c454d)), closes [#468](https://github.com/stride-coach/stride/issues/468)

## [2.0.0](https://github.com/stride-coach/stride/compare/v1.4.0...v2.0.0) (2026-11-11)


### Features

* **activities:** rebuild the list and the activity page on the Dense patterns ([#438](https://github.com/stride-coach/stride/issues/438)) ([6e8c1f0](https://github.com/stride-coach/stride/commit/6e8c1f025616797dd184ed589e3a9a15d228fcca))
* **app:** rebuild Nutrition, Matériel and Notifications on Dense in their V2 places ([#447](https://github.com/stride-coach/stride/issues/447)) ([fea6739](https://github.com/stride-coach/stride/commit/fea67394f5c175d476b3fe2d478d56002c3b9f06))
* **auth:** rebuild auth and onboarding on Dense without the halo ([#452](https://github.com/stride-coach/stride/issues/452)) ([896db5d](https://github.com/stride-coach/stride/commit/896db5d680283b32d6527c60731c130662b591b0))
* **brand:** adopt the Topo logo, the Dense app icon and Dense auth e-mails ([#459](https://github.com/stride-coach/stride/issues/459)) ([66e8a54](https://github.com/stride-coach/stride/commit/66e8a54a6b789e0f296799bc2faa0b69848df4ed))
* **coach:** one main thread with topics that close into a summary ([#466](https://github.com/stride-coach/stride/issues/466)) ([b366794](https://github.com/stride-coach/stride/commit/b3667947ea8b7f9e7a128dd6f4e57f75d010eecd)), closes [#463](https://github.com/stride-coach/stride/issues/463)
* **coach:** prepare a close A race inside the previous season ([#462](https://github.com/stride-coach/stride/issues/462)) ([f646afb](https://github.com/stride-coach/stride/commit/f646afb7fb9c442ea9d8517eaf97ca6c3cdc88bf)), closes [#451](https://github.com/stride-coach/stride/issues/451)
* **coach:** rebuild Coach on Dense with role galets instead of named staff ([#446](https://github.com/stride-coach/stride/issues/446)) ([bc595df](https://github.com/stride-coach/stride/commit/bc595dfd4685e261e196f1bf5a353f2e4ec87f30))
* **coach:** search the conversation with the staff ([#467](https://github.com/stride-coach/stride/issues/467)) ([98f4e01](https://github.com/stride-coach/stride/commit/98f4e01185966e45c0694269e86f3184d4e637d9)), closes [#464](https://github.com/stride-coach/stride/issues/464)
* **design-system:** add the Dense data patterns ([#412](https://github.com/stride-coach/stride/issues/412)) ([79fc344](https://github.com/stride-coach/stride/commit/79fc344eaf4fbfa1f3365563ba80e5bdd227ecbe))
* **health:** move Santé to /health and rebuild it on the Dense patterns ([#439](https://github.com/stride-coach/stride/issues/439)) ([056af4b](https://github.com/stride-coach/stride/commit/056af4b7b644923eaa4dd3f8f49e7d258173e0b0))
* **plan:** rebuild the programme and session panel on the Dense patterns ([#436](https://github.com/stride-coach/stride/issues/436)) ([bceb3c7](https://github.com/stride-coach/stride/commit/bceb3c7f59de61c0a7c03dcddcf55e49f4fbb5be))
* **plan:** restyle proposals, review, history and debrief to Dense ([#437](https://github.com/stride-coach/stride/issues/437)) ([a426e73](https://github.com/stride-coach/stride/commit/a426e7331badf71619e219b934a9ab4bd7b910d8))
* **plans:** show archived plans as read-only past seasons ([#461](https://github.com/stride-coach/stride/issues/461)) ([e5119ab](https://github.com/stride-coach/stride/commit/e5119ab5615e3475b6fbc42c2b32d3515566c4b8))
* **plans:** show the plan as seasons with a season switcher ([#458](https://github.com/stride-coach/stride/issues/458)) ([7963a8c](https://github.com/stride-coach/stride/commit/7963a8c9fa230d54a0582ae44575aefc367d3514))
* **public:** rebuild the landing, legal and system pages on Dense ([#453](https://github.com/stride-coach/stride/issues/453)) ([81de6bd](https://github.com/stride-coach/stride/commit/81de6bd5f3b7587d86e167cf027315366ddb9116))
* **races:** rebuild the race course, nutrition, gear and waypoints on Dense ([#445](https://github.com/stride-coach/stride/issues/445)) ([073476b](https://github.com/stride-coach/stride/commit/073476b921a707274fc427bf5ece1360b04267bd))
* **races:** rebuild the season list and the race strategy on the Dense patterns ([#443](https://github.com/stride-coach/stride/issues/443)) ([1a7c2df](https://github.com/stride-coach/stride/commit/1a7c2df0088fc1a0ccb7dd47faf739aaca86f722))
* **settings:** rebuild Réglages on Dense with Notifications and Apparence pages ([#449](https://github.com/stride-coach/stride/issues/449)) ([da80454](https://github.com/stride-coach/stride/commit/da804545d3c0ea1f86bc855c6baa4418914800b0))
* **shell:** move the desktop app into the Dense frame ([#432](https://github.com/stride-coach/stride/issues/432)) ([41b509d](https://github.com/stride-coach/stride/commit/41b509d85e1bbc6bcbc8cf18c1e07784370f3d18))
* **shell:** move the mobile app into the Dense frame ([#434](https://github.com/stride-coach/stride/issues/434)) ([2b36058](https://github.com/stride-coach/stride/commit/2b360588e62dad2e97192e8253319f0bbb744d4e))
* **theme:** switch the app to the Dense design system ([#409](https://github.com/stride-coach/stride/issues/409)) ([72b4b43](https://github.com/stride-coach/stride/commit/72b4b43cc7255d5e733d5862f4ae041efb581e1e))
* **today:** rebuild Aujourd’hui on the Dense patterns ([#435](https://github.com/stride-coach/stride/issues/435)) ([db22242](https://github.com/stride-coach/stride/commit/db2224291bfae1e7e7a8c442908318a7bc0df780))
* **ui:** restyle the shadcn primitives to Dense ([#411](https://github.com/stride-coach/stride/issues/411)) ([7c0c374](https://github.com/stride-coach/stride/commit/7c0c3747ddf02927665ae06ffba249eaa3acee9b))


### Bug Fixes

* **coach:** keep race sessions to the race itself ([#442](https://github.com/stride-coach/stride/issues/442)) ([36b8647](https://github.com/stride-coach/stride/commit/36b86476e5c6cf9525c3e2ebc4a41afa21bba58a)), closes [#440](https://github.com/stride-coach/stride/issues/440)
* **plans:** keep the flat-lap threshold pace consistent with other evidence ([#444](https://github.com/stride-coach/stride/issues/444)) ([02455e3](https://github.com/stride-coach/stride/commit/02455e3ade25b7fae1949ae15e50602da59fee3a)), closes [#441](https://github.com/stride-coach/stride/issues/441)
* **shell:** show the relief through the content panel and match the board contours ([#457](https://github.com/stride-coach/stride/issues/457)) ([4d9ae90](https://github.com/stride-coach/stride/commit/4d9ae90ea90bdd02481bf24e3ab16a2fc86a824d)), closes [#454](https://github.com/stride-coach/stride/issues/454)


### Miscellaneous Chores

* **design:** remove the Night Track leftovers ([#460](https://github.com/stride-coach/stride/issues/460)) ([e8e5458](https://github.com/stride-coach/stride/commit/e8e5458dd2f99e4c69268892a192a56fc5480f9e)), closes [#407](https://github.com/stride-coach/stride/issues/407)

## [1.4.0](https://github.com/stride-coach/stride/compare/v1.3.0...v1.4.0) (2026-11-08)


### Features

* **coach:** let the coach add a session to a day and cap a day's total time ([#380](https://github.com/stride-coach/stride/issues/380)) ([79e4d8c](https://github.com/stride-coach/stride/commit/79e4d8cb453ded036919a9c16a55dbec28b8671e))
* **design:** add the Halo Volt pattern to auth and onboarding welcome ([#373](https://github.com/stride-coach/stride/issues/373)) ([0b9123f](https://github.com/stride-coach/stride/commit/0b9123fff3be8e77a3f9a738a5e74656d33ba0ac))
* **plans:** show double days as separate sessions on Plan and Today ([#377](https://github.com/stride-coach/stride/issues/377)) ([935e2bf](https://github.com/stride-coach/stride/commit/935e2bf6bd4e955e05cb60b79bf5e696e22d4495))


### Bug Fixes

* **coach:** raise session budgets and let athletes resend a failed message ([#379](https://github.com/stride-coach/stride/issues/379)) ([f75e871](https://github.com/stride-coach/stride/commit/f75e871cec9b7d88c96191e5e40b80f549befbc3))
* **coach:** stop coach turns hanging and keep specialist messages ([#375](https://github.com/stride-coach/stride/issues/375)) ([6d8d340](https://github.com/stride-coach/stride/commit/6d8d3400c0b64ee36cffb6a3f867a299ce56cf75))
* **e2e:** keep the e2e app server out of the Playwright lock ([#372](https://github.com/stride-coach/stride/issues/372)) ([40087fe](https://github.com/stride-coach/stride/commit/40087fe2d2eb9c461696d3809763197e9a8b8f08)), closes [#371](https://github.com/stride-coach/stride/issues/371)

## [1.3.0](https://github.com/Julestblt/Stride/compare/v1.2.0...v1.3.0) (2026-10-24)


### Features

* **299:** Today answers what to do with the session and the form ([#304](https://github.com/Julestblt/Stride/issues/304)) ([3c795d4](https://github.com/Julestblt/Stride/commit/3c795d410666b7e18ffce479ad2a89dccd78d9ae))
* **300:** Races V2 with Plan de course, Nutrition and Équipement ([#311](https://github.com/Julestblt/Stride/issues/311)) ([574fee7](https://github.com/Julestblt/Stride/commit/574fee7c11a8216df60bec2b6549e4610956831a))
* **301:** Activités V2 with weekly totals, plan status and one activity panel ([#324](https://github.com/Julestblt/Stride/issues/324)) ([ae10750](https://github.com/Julestblt/Stride/commit/ae1075055b943b2a4e103ed35340394626328923))
* **302:** nutrition day timeline around the session and one fueling model ([#328](https://github.com/Julestblt/Stride/issues/328)) ([9dff988](https://github.com/Julestblt/Stride/commit/9dff9889259d4b87b7fe531a6aab0e02bd8bd637))
* **303:** visible zones, concrete athlete model and no fake settings controls ([#322](https://github.com/Julestblt/Stride/issues/322)) ([52d7357](https://github.com/Julestblt/Stride/commit/52d7357309cda12c61bafedf8b4c0506f31bfdd1))
* **305:** open sessions in a panel over the current page ([#307](https://github.com/Julestblt/Stride/issues/307)) ([62ce954](https://github.com/Julestblt/Stride/commit/62ce9543482b6b32ea0b2e4cc92085713fae75de))
* **316:** show every activity matched to a session with cumulative figures ([#317](https://github.com/Julestblt/Stride/issues/317)) ([59af8f9](https://github.com/Julestblt/Stride/commit/59af8f9a8f17ee97e45550f92c75d6f4dd07b57f))
* **318:** public landing page and legal pages ([#321](https://github.com/Julestblt/Stride/issues/321)) ([53c5cbf](https://github.com/Julestblt/Stride/commit/53c5cbf2f7f604f3b000077488455d238f0ec00b))
* **323:** collect explicit health-data consent at the Garmin step ([#326](https://github.com/Julestblt/Stride/issues/326)) ([#327](https://github.com/Julestblt/Stride/issues/327)) ([a63d9ac](https://github.com/Julestblt/Stride/commit/a63d9ac949cecd8d7fc282e857867cf92fe6746f))


### Bug Fixes

* **312:** keep the notification filter row at full height ([#313](https://github.com/Julestblt/Stride/issues/313)) ([c98dada](https://github.com/Julestblt/Stride/commit/c98dada43aacfb78e96c714ab1fad2311a3374d7))
* **314:** let athletes insert updated_at on pair decisions and choices ([#315](https://github.com/Julestblt/Stride/issues/315)) ([6f56ab9](https://github.com/Julestblt/Stride/commit/6f56ab9dbae1e8f5c89418231c3caa0f9ca3d26f))
* **319:** run roadbook extraction and onboarding insights on Claude ([#320](https://github.com/Julestblt/Stride/issues/320)) ([d25bf44](https://github.com/Julestblt/Stride/commit/d25bf446faa292a651cc54bb547a77855c6c53a4))

## [1.2.0](https://github.com/Julestblt/Stride/compare/v1.1.0...v1.2.0) (2026-10-24)


### Features

* **291:** Progression V2 with Forme, Corps and Records ([#296](https://github.com/Julestblt/Stride/issues/296)) ([d2704f7](https://github.com/Julestblt/Stride/commit/d2704f78a8c05f7149d146df9496b2db5ca80447))


### Bug Fixes

* **290:** audit quick wins on settings, Progression, races and activities ([#292](https://github.com/Julestblt/Stride/issues/292)) ([9fd140e](https://github.com/Julestblt/Stride/commit/9fd140e0a33ca6cc11a989958c21be8745aaaf00))
* **297:** consistent page titles and English-only URLs ([#298](https://github.com/Julestblt/Stride/issues/298)) ([c62d673](https://github.com/Julestblt/Stride/commit/c62d673dc7905198ed870a84a08a5d8afbc3d439))

## [1.1.0](https://github.com/Julestblt/Stride/compare/v1.0.1...v1.1.0) (2026-10-23)


### Features

* **284:** installable app and push notifications ([#285](https://github.com/Julestblt/Stride/issues/285)) ([fc6295c](https://github.com/Julestblt/Stride/commit/fc6295c56c174101854f2a94de610139400ccbd1))


### Bug Fixes

* **287:** respect iPhone safe areas and stop zoom on field focus ([#288](https://github.com/Julestblt/Stride/issues/288)) ([47ddbd9](https://github.com/Julestblt/Stride/commit/47ddbd9a548e0d8745ce5e7fd7be794f7b2636fc))
* **app-shell:** keep the mobile sidebar clear of iPhone safe areas ([#289](https://github.com/Julestblt/Stride/issues/289)) ([4804c11](https://github.com/Julestblt/Stride/commit/4804c11a4631dc588a018e30830c5f8eb9e27d6b))

## [1.0.1](https://github.com/Julestblt/Stride/compare/v1.0.0...v1.0.1) (2026-10-23)


### Bug Fixes

* **275:** keep the race reading open when the weather loads ([#279](https://github.com/Julestblt/Stride/issues/279)) ([0cc2061](https://github.com/Julestblt/Stride/commit/0cc20613b3b62bf8767d0cd493948cd53a33bb2c))
* **280:** redirect auth actions straight to their destination ([#282](https://github.com/Julestblt/Stride/issues/282)) ([8298274](https://github.com/Julestblt/Stride/commit/829827468e3c090df7833ca9d0110e3d51b21838))

## [1.0.0](https://github.com/Julestblt/Stride/compare/v0.1.0...v1.0.0) (2026-10-23)


### Features

* **100:** plan templates, skeleton and feasibility ([#118](https://github.com/Julestblt/Stride/issues/118)) ([0f14cef](https://github.com/Julestblt/Stride/commit/0f14cefb59111e2de98994783be56901f2722b5a))
* **101:** session library and complete plan detailing ([#121](https://github.com/Julestblt/Stride/issues/121)) ([17cd547](https://github.com/Julestblt/Stride/commit/17cd547a4160aa19830c6582f77a2fa4c0bf594f))
* **102:** read-only plan screens with the deterministic draft ([#123](https://github.com/Julestblt/Stride/issues/123)) ([dcb44c3](https://github.com/Julestblt/Stride/commit/dcb44c3c5722cb7490934f6c6739d4cdd30d47b5))
* **103:** plan and proposal schema with RLS and versioned apply ([#126](https://github.com/Julestblt/Stride/issues/126)) ([4eaaf96](https://github.com/Julestblt/Stride/commit/4eaaf967e1a3b284b9c5f793112bd10dd0124dc4))
* **104:** planned-versus-completed matching and Régularité ([#127](https://github.com/Julestblt/Stride/issues/127)) ([e55767c](https://github.com/Julestblt/Stride/commit/e55767cf47f11314e9d01b76ae7bd5ac59485571))
* **106:** complete settings overview to match design ([#108](https://github.com/Julestblt/Stride/issues/108)) ([12741b6](https://github.com/Julestblt/Stride/commit/12741b645278c30326d1c871b5f522f4b00f8342))
* **135:** Plan shows the active plan with the Programme complet overview ([#142](https://github.com/Julestblt/Stride/issues/142)) ([6e33f01](https://github.com/Julestblt/Stride/commit/6e33f01d665cfb7fab4800d942dbda6a6298004f))
* **136:** coaching runtime foundations on Managed Agents ([#164](https://github.com/Julestblt/Stride/issues/164)) ([406aed8](https://github.com/Julestblt/Stride/commit/406aed8325ced3a202fe25b3a9442ce56083c4de))
* **137:** typed coaching tool registry and compact athlete context ([#165](https://github.com/Julestblt/Stride/issues/165)) ([c15b3d5](https://github.com/Julestblt/Stride/commit/c15b3d5da5c751f1e20f0efded90e9d9417372f1))
* **138:** review, accept and reject plan proposals with change history ([#169](https://github.com/Julestblt/Stride/issues/169)) ([ef5b092](https://github.com/Julestblt/Stride/commit/ef5b09241cd8e6d69d32f351cc67e2f48a76c99d))
* **139:** coach conversations, thread and Suivi in Stride ([#170](https://github.com/Julestblt/Stride/issues/170)) ([44e39f6](https://github.com/Julestblt/Stride/commit/44e39f67c0d0f6c41da83792fa6591cb959323fa))
* **139:** L'équipe page and staff face choice ([#172](https://github.com/Julestblt/Stride/issues/172)) ([ae61659](https://github.com/Julestblt/Stride/commit/ae61659e68f2390afdec64962122690617f43c38))
* **143:** Plan opens a session in a side panel ([#145](https://github.com/Julestblt/Stride/issues/145)) ([6a2081c](https://github.com/Julestblt/Stride/commit/6a2081c19b461beb44bffc708a368563f453b0c7))
* **151:** show the expected pace for every running step ([#162](https://github.com/Julestblt/Stride/issues/162)) ([dd0edc5](https://github.com/Julestblt/Stride/commit/dd0edc5365dca5808ab768e2a45c2f47b77db896))
* **155:** race target pace, compact Stride reading and Plan week 80/20 ([#156](https://github.com/Julestblt/Stride/issues/156)) ([2e92cff](https://github.com/Julestblt/Stride/commit/2e92cffef6d1da11b3023c6930b3c60988d718a8))
* **157:** manual Garmin sync from settings, the data panel and mobile pull-to-sync ([#159](https://github.com/Julestblt/Stride/issues/159)) ([920c0e9](https://github.com/Julestblt/Stride/commit/920c0e9b9760cd55dbf509372bb049ad645e18a6))
* **158:** persist automatic session matches after each activity import ([#161](https://github.com/Julestblt/Stride/issues/161)) ([5e7cc7d](https://github.com/Julestblt/Stride/commit/5e7cc7da7c6507bd0d527d897c04db3a442522a7)), closes [#158](https://github.com/Julestblt/Stride/issues/158)
* **160:** Aujourd’hui page with the day's session, form and week ([#163](https://github.com/Julestblt/Stride/issues/163)) ([4b1e57e](https://github.com/Julestblt/Stride/commit/4b1e57e3e343a8226c37401db77d16bda196283e))
* **171:** group conversation with the coaching staff ([#173](https://github.com/Julestblt/Stride/issues/173)) ([d3cefcb](https://github.com/Julestblt/Stride/commit/d3cefcba8d0e2774816c1ae911ec15383471e566))
* **174:** composer context chips for the Coach conversation ([#176](https://github.com/Julestblt/Stride/issues/176)) ([bbd7721](https://github.com/Julestblt/Stride/commit/bbd7721ba901d635ededefa7e43aefa2095bc571))
* **174:** mobile tab bar in the app shell ([#175](https://github.com/Julestblt/Stride/issues/175)) ([1800123](https://github.com/Julestblt/Stride/commit/1800123b6bfa3d0be6b288722012e9c44dd2d8df))
* **174:** suggested replies under the Coach composer ([#182](https://github.com/Julestblt/Stride/issues/182)) ([b304ef5](https://github.com/Julestblt/Stride/commit/b304ef55d69522a53d8162dfdf58e628d3f4a77a))
* **184:** extend the active plan for a race added after its end ([#186](https://github.com/Julestblt/Stride/issues/186)) ([e8f565e](https://github.com/Julestblt/Stride/commit/e8f565ecfdf7a99245ffeb55c4947c63c18defd8))
* **188:** Coach turns survive a page refresh and show progress during long writes ([#189](https://github.com/Julestblt/Stride/issues/189)) ([51a115b](https://github.com/Julestblt/Stride/commit/51a115bdd45188ef9c98c2133072e7e68c751892))
* **190:** send planned sessions to the Garmin watch ([#195](https://github.com/Julestblt/Stride/issues/195)) ([24b406e](https://github.com/Julestblt/Stride/commit/24b406ee82b4d30bb50ebf18f448c1967ad9f0c9))
* **196:** copy the full program as text for a second opinion ([#197](https://github.com/Julestblt/Stride/issues/197)) ([c8be397](https://github.com/Julestblt/Stride/commit/c8be39716d8a2dfb5c4e7c20506943a4510160c0))
* **198:** credible ultra-distance plans ([#199](https://github.com/Julestblt/Stride/issues/199)) ([3b494a8](https://github.com/Julestblt/Stride/commit/3b494a83491c1493367b817f9a99d4c2e2fee3d6))
* **202:** Sports Director, Course Strategist and Nutritionist on the coaching staff ([#209](https://github.com/Julestblt/Stride/issues/209)) ([dcbf3a7](https://github.com/Julestblt/Stride/commit/dcbf3a72e6c5845692333ef95b33270f91512fa1))
* **207:** let the Coach rewrite a date range of the active plan ([#208](https://github.com/Julestblt/Stride/issues/208)) ([b37f95e](https://github.com/Julestblt/Stride/commit/b37f95edef0f9690d71663d3d506619d8f1f702c))
* **225:** recommended pair for every planned session ([#234](https://github.com/Julestblt/Stride/issues/234)) ([9261e81](https://github.com/Julestblt/Stride/commit/9261e810e0641c00612fb596732476ba11925a34))
* **226:** activity pair check, auto-assign and Garmin write-back ([#235](https://github.com/Julestblt/Stride/issues/235)) ([e660713](https://github.com/Julestblt/Stride/commit/e660713075f3d78c17d2019877004d59fa10ebd0))
* **227:** Coach and Course Strategist gear knowledge ([#236](https://github.com/Julestblt/Stride/issues/236)) ([ba4387c](https://github.com/Julestblt/Stride/commit/ba4387cbd27020aef76e905b4d02062c359f69b4))
* **230:** use sonner toasts for dynamic feedback ([#231](https://github.com/Julestblt/Stride/issues/231)) ([6a89d82](https://github.com/Julestblt/Stride/commit/6a89d82bf306d22b50529fa789cbcb72c14c9fb0))
* **232:** redirect the root route to sign-in or today ([#233](https://github.com/Julestblt/Stride/issues/233)) ([5619043](https://github.com/Julestblt/Stride/commit/5619043951c519f10542600855f1bddb8d8030ae))
* **237:** Garmin sources for the notification center ([#242](https://github.com/Julestblt/Stride/issues/242)) ([d5913f6](https://github.com/Julestblt/Stride/commit/d5913f63395d90cf27ffbf8376055ddc4fb51cad))
* **237:** in-app notification center for plan and staff events ([#238](https://github.com/Julestblt/Stride/issues/238)) ([0747547](https://github.com/Julestblt/Stride/commit/0747547bf8fdbd2233af54d1081f48925295ea3e))
* **239:** light, dark and system theme switcher in the header ([#240](https://github.com/Julestblt/Stride/issues/240)) ([3151df6](https://github.com/Julestblt/Stride/commit/3151df6d670a5d39f7454f8207f7cc0f485abaf7))
* **243:** non-running sessions: neutral mobility status, no intensity view, footprints easy-run icon ([#244](https://github.com/Julestblt/Stride/issues/244)) ([7fe9542](https://github.com/Julestblt/Stride/commit/7fe954211109d32809cb1547a245e485188745ea))
* **243:** session kind tiles use the board glyphs ([#246](https://github.com/Julestblt/Stride/issues/246)) ([a9f943e](https://github.com/Julestblt/Stride/commit/a9f943e666262c1131d878199fbab9897a91c4f4))
* **245:** manual "C'est fait" check-in for mobility sessions ([#247](https://github.com/Julestblt/Stride/issues/247)) ([5d812fc](https://github.com/Julestblt/Stride/commit/5d812fcf637a24b7c34f109c2099e9f8fc0a2fd4))
* **248:** guided fartlek sessions in plans, panel, watch and coach ([#249](https://github.com/Julestblt/Stride/issues/249)) ([e43a0ea](https://github.com/Julestblt/Stride/commit/e43a0eae1968d36211ccf6f44b38c89dc1352981))
* **251:** post-session debrief with step-by-step results, verdict, feeling and coach hand-off ([#252](https://github.com/Julestblt/Stride/issues/252)) ([c775d39](https://github.com/Julestblt/Stride/commit/c775d399d08dbee93e16ee686be8f816371446ae))
* **255:** route skeletons on every app and settings page (part 1) ([#263](https://github.com/Julestblt/Stride/issues/263)) ([74ad3e7](https://github.com/Julestblt/Stride/commit/74ad3e71e0036e45315a949345d60ca00f0181f5))
* **255:** stream slow blocks and parallelise independent reads ([#271](https://github.com/Julestblt/Stride/issues/271)) ([5827508](https://github.com/Julestblt/Stride/commit/5827508e7d872783422a580d5d75e45d5e69c410))
* **255:** stream the app shell without waiting for Garmin ([#270](https://github.com/Julestblt/Stride/issues/270)) ([0de3bb0](https://github.com/Julestblt/Stride/commit/0de3bb0eb4778aff8b9650e05e40a9d151fe245b))
* **256:** keep errors and missing items inside the app shell ([#272](https://github.com/Julestblt/Stride/issues/272)) ([f3eb059](https://github.com/Julestblt/Stride/commit/f3eb059fbe81618ba582ff2db1d4fe433ff03e1b))
* **404:** implement French not-found page ([#25](https://github.com/Julestblt/Stride/issues/25)) ([c507221](https://github.com/Julestblt/Stride/commit/c507221d8442ab65f19b73fc3c918dcff893777e))
* **96:** plan domain model, session structure and typed operations ([#112](https://github.com/Julestblt/Stride/issues/112)) ([30ca231](https://github.com/Julestblt/Stride/commit/30ca2313d8df2e9910a869aaa65d7de68d873a5d))
* **97:** athlete time zone, weekly ceiling and unavailable dates ([#115](https://github.com/Julestblt/Stride/issues/115)) ([eca9b24](https://github.com/Julestblt/Stride/commit/eca9b245234aa55ccaad337fd0adc9c9cd661579))
* **98:** compute training targets for structured sessions ([#116](https://github.com/Julestblt/Stride/issues/116)) ([5ba28be](https://github.com/Julestblt/Stride/commit/5ba28bef6f4b39f301b2c186e213d1edac2141fd))
* **99:** add the deterministic plan validator and rule catalogue ([#117](https://github.com/Julestblt/Stride/issues/117)) ([b02e9b1](https://github.com/Julestblt/Stride/commit/b02e9b15491b7605614a910de878eee8a0acc1b4))
* **activities:** activity detail with GPS routes, charts and effort ([#65](https://github.com/Julestblt/Stride/issues/65)) ([d99fee7](https://github.com/Julestblt/Stride/commit/d99fee7fbcbeeec04333a5df67d56c3fb7cd3136))
* **activities:** application shell and Garmin activity history ([#63](https://github.com/Julestblt/Stride/issues/63)) ([5324c21](https://github.com/Julestblt/Stride/commit/5324c216f370d4ac7ad55e2830a64ebc6782f668))
* **activities:** complete activity previews ([#69](https://github.com/Julestblt/Stride/issues/69)) ([991e453](https://github.com/Julestblt/Stride/commit/991e4531b11e61d12c2859698c0d7e6a9ff7d633))
* add environment and testing foundations ([a01a5a2](https://github.com/Julestblt/Stride/commit/a01a5a24a16f0d794855884df3eda26a191bff2d))
* add keyboard and gesture help ([#79](https://github.com/Julestblt/Stride/issues/79)) ([4570610](https://github.com/Julestblt/Stride/commit/4570610b05ea57bffbd089279e3bb8e7d1b2e5cb))
* **auth:** add branded Supabase email templates ([#20](https://github.com/Julestblt/Stride/issues/20)) ([b6403bb](https://github.com/Julestblt/Stride/commit/b6403bb06855c7528ef74fe850d1c4adbe51cdc1))
* **auth:** complete signup email confirmation flow ([#23](https://github.com/Julestblt/Stride/issues/23)) ([3e52b3d](https://github.com/Julestblt/Stride/commit/3e52b3d07a7ac7a2accb5a42260b89c07a7cfa01))
* **auth:** expose session state and sign-out ([#27](https://github.com/Julestblt/Stride/issues/27)) ([daac608](https://github.com/Julestblt/Stride/commit/daac6087281eb0d5a152df3fb5dcbe7efd2a5109))
* **auth:** implement Night Track screens with Supabase authentication ([#10](https://github.com/Julestblt/Stride/issues/10)) ([697d5a8](https://github.com/Julestblt/Stride/commit/697d5a87cd30267a3d8609fbfec62ccc9e11c66b))
* **auth:** match password recovery to the approved mobile reference ([#15](https://github.com/Julestblt/Stride/issues/15)) ([601ea7a](https://github.com/Julestblt/Stride/commit/601ea7aa7df2629d8428e2e40408204e9a0aea3c)), closes [#14](https://github.com/Julestblt/Stride/issues/14)
* **db:** add onboarding persistence schema with owner-only RLS ([#42](https://github.com/Julestblt/Stride/issues/42)) ([42f26ba](https://github.com/Julestblt/Stride/commit/42f26ba8881778f0664a81b918b38b42d9d09481))
* **design:** implement Night Track design system foundations ([#13](https://github.com/Julestblt/Stride/issues/13)) ([499e05d](https://github.com/Julestblt/Stride/commit/499e05d801f9966589c0675dc985ee2b34bb5fb7))
* establish the Stride Night Track theme ([#7](https://github.com/Julestblt/Stride/issues/7)) ([5f63efe](https://github.com/Julestblt/Stride/commit/5f63efedecb322a94bed4d82e26f5a1f18be48c6))
* **garmin:** add server-only garmin_mcp REST client ([#41](https://github.com/Julestblt/Stride/issues/41)) ([b70b66d](https://github.com/Julestblt/Stride/commit/b70b66d01567b408cbd303bf71bfc8082bdb1e36))
* **gear:** Matériel pages, pairs created in Garmin and described from their name ([#229](https://github.com/Julestblt/Stride/issues/229)) ([e3e64fc](https://github.com/Julestblt/Stride/commit/e3e64fc62721c90eed795fba318e67f9482112e5))
* match profile settings and value editors to design references ([#107](https://github.com/Julestblt/Stride/issues/107)) ([a6fc419](https://github.com/Julestblt/Stride/commit/a6fc419c9fec46574da6cf8c71dc1e6c35d8afbb))
* **onboarding:** add About you step with autosave ([#56](https://github.com/Julestblt/Stride/issues/56)) ([5c7167f](https://github.com/Julestblt/Stride/commit/5c7167ffed48b701f6d74d4aaa4aa3f96d84d862))
* **onboarding:** add Ce que je remarque import insights ([#54](https://github.com/Julestblt/Stride/issues/54)) ([6cd9314](https://github.com/Julestblt/Stride/commit/6cd9314c33d86f85dac0ec4880015cd2552bc969))
* **onboarding:** add Connect Garmin step ([#48](https://github.com/Julestblt/Stride/issues/48)) ([e7421c6](https://github.com/Julestblt/Stride/commit/e7421c637c4c92c824f9d9decdacb74632f9e685))
* **onboarding:** add Goals and races step ([#57](https://github.com/Julestblt/Stride/issues/57)) ([eb8f7fc](https://github.com/Julestblt/Stride/commit/eb8f7fc4598f4e20e3e4d1bea761745c7de141ec))
* **onboarding:** add guarded progression and shared shell ([#44](https://github.com/Julestblt/Stride/issues/44)) ([a7e1d10](https://github.com/Julestblt/Stride/commit/a7e1d1051cb9419228f25a7f4f5e78e100b2f216))
* **onboarding:** add import history step ([#51](https://github.com/Julestblt/Stride/issues/51)) ([3733240](https://github.com/Julestblt/Stride/commit/3733240cf4bece4b7cc02b8ce8ecdba40054a6be))
* **onboarding:** add Welcome step with persisted completion ([#45](https://github.com/Julestblt/Stride/issues/45)) ([b5968e7](https://github.com/Julestblt/Stride/commit/b5968e7ad507dd863542f75360801feb0f1944b6))
* **onboarding:** follow the state model in the onboarding shell ([#50](https://github.com/Julestblt/Stride/issues/50)) ([064fcd6](https://github.com/Julestblt/Stride/commit/064fcd6a5749ea3ab02741be190d8773d3719727))
* **onboarding:** review running profile with heart rate zones and habits ([#58](https://github.com/Julestblt/Stride/issues/58)) ([869df41](https://github.com/Julestblt/Stride/commit/869df41016af45e5215cc7e40659349d1312fa95))
* **progress:** add the Records view ([#85](https://github.com/Julestblt/Stride/issues/85)) ([295b6c7](https://github.com/Julestblt/Stride/commit/295b6c73025bced174fb4931a5b57694ca227da5))
* **races:** add the races list with loading feedback ([#91](https://github.com/Julestblt/Stride/issues/91)) ([94ea7a4](https://github.com/Julestblt/Stride/commit/94ea7a4fd95c86bb08fa1c364ec49a742b203b23))
* **races:** build race workspace and course preparation ([#81](https://github.com/Julestblt/Stride/issues/81)) ([47ccebf](https://github.com/Julestblt/Stride/commit/47ccebfbbcf643af838fbafdefec0f1bdfefea98))
* **settings:** add athlete settings area ([#71](https://github.com/Julestblt/Stride/issues/71)) ([f30392f](https://github.com/Julestblt/Stride/commit/f30392f0f361315179ecebda83835abc09d3b3ba))


### Bug Fixes

* **102:** plan objective selection and heading follow-ups ([#125](https://github.com/Julestblt/Stride/issues/125)) ([43af567](https://github.com/Julestblt/Stride/commit/43af5675c9ca6b61e587caf09cdcf4e6c3598319))
* **146:** estimate Plan weekly volume from athlete paces, running only ([#149](https://github.com/Julestblt/Stride/issues/149)) ([e3a92b8](https://github.com/Julestblt/Stride/commit/e3a92b879b6fca9a7376e4c9b6617f764c321fc2))
* **150:** use the imported race course as the source of truth ([#152](https://github.com/Julestblt/Stride/issues/152)) ([91a04aa](https://github.com/Julestblt/Stride/commit/91a04aaf552fa5868be887cffb188b158703b4ca))
* **167:** enforce each agent's tool allowlist when running custom tools ([#168](https://github.com/Julestblt/Stride/issues/168)) ([e1d5c3b](https://github.com/Julestblt/Stride/commit/e1d5c3b7dd24ed5fd33e44a94ca200bd2b62b662))
* **177:** upgrade Playwright to run e2e on Chromium 156 ([#178](https://github.com/Julestblt/Stride/issues/178)) ([b608215](https://github.com/Julestblt/Stride/commit/b608215e1e2af3ca342ebdc27977c76b4c30f958)), closes [#177](https://github.com/Julestblt/Stride/issues/177)
* **179:** stop e2e runs from recompiling and flaking on dev compiles ([#180](https://github.com/Julestblt/Stride/issues/180)) ([2ea3628](https://github.com/Julestblt/Stride/commit/2ea3628decec001de0c2e7955a74b0bbc0f2290d))
* **191:** show a proposal card when the Coach extends the plan ([#192](https://github.com/Julestblt/Stride/issues/192)) ([d38c553](https://github.com/Julestblt/Stride/commit/d38c553aa0c8cd10ada96e97fe27e09312ab950a))
* **200:** validate Coach plan proposals with structured health input ([#201](https://github.com/Julestblt/Stride/issues/201)) ([7877943](https://github.com/Julestblt/Stride/commit/78779439654f63c123ae497bd5a1f0bd4c5a463b))
* **210:** keep staff messages and plan export consistent ([#211](https://github.com/Julestblt/Stride/issues/211)) ([dc9e66c](https://github.com/Julestblt/Stride/commit/dc9e66c13d8034a46ff00b448d32fbd1e4404b7f))
* **215:** French auth flow and first board alignment fixes ([#216](https://github.com/Julestblt/Stride/issues/216)) ([63a7844](https://github.com/Julestblt/Stride/commit/63a7844f4b9af9395c5397cffd7229304d05fda4))
* **254:** one navigation feedback, never the thread over a skeleton ([#260](https://github.com/Julestblt/Stride/issues/260)) ([49a2ed9](https://github.com/Julestblt/Stride/commit/49a2ed9d609497127acc8ac7bcf341ceca5e3bee))
* **261:** resume pending autosave when its effects reconnect ([#262](https://github.com/Julestblt/Stride/issues/262)) ([e407949](https://github.com/Julestblt/Stride/commit/e40794925ebec7ef2f03702fb5c684cea179b7d5)), closes [#261](https://github.com/Julestblt/Stride/issues/261)
* **276:** keep test tooling out of the Docker build context ([#277](https://github.com/Julestblt/Stride/issues/277)) ([7edcecd](https://github.com/Julestblt/Stride/commit/7edcecd71bfe8d3b28523772a008843916466be3)), closes [#276](https://github.com/Julestblt/Stride/issues/276)
* **activities:** expand preview on wide screens ([#73](https://github.com/Julestblt/Stride/issues/73)) ([5320960](https://github.com/Julestblt/Stride/commit/53209605dad8b66dffd816192c17150944ebefcd))
* **app-shell:** hide past races from the sidebar objectives ([#250](https://github.com/Julestblt/Stride/issues/250)) ([66b1e33](https://github.com/Julestblt/Stride/commit/66b1e33644af374389fe1d85e4da72e8c2c1faeb))
* **auth:** explain missing recovery verifier ([#18](https://github.com/Julestblt/Stride/issues/18)) ([c8c9ae4](https://github.com/Julestblt/Stride/commit/c8c9ae4e663adcf4fb3404aad7930e3f50d8090b))
* **loading:** keep content in place when fallbacks resolve ([#93](https://github.com/Julestblt/Stride/issues/93)) ([6b668f9](https://github.com/Julestblt/Stride/commit/6b668f9ef1844292cc9c0bb30621c78a26e156a6))
* **nav:** match sidebar and tab bar icons to the design board ([#213](https://github.com/Julestblt/Stride/issues/213)) ([bebd39f](https://github.com/Julestblt/Stride/commit/bebd39f4aba5aa83bf4671dca42fb776819a447d))
* **onboarding:** keep the shell visible during step navigation ([#47](https://github.com/Julestblt/Stride/issues/47)) ([059c82a](https://github.com/Julestblt/Stride/commit/059c82a7c39d67450ababa4e1ade11cb8408c920)), closes [#46](https://github.com/Julestblt/Stride/issues/46)
* **onboarding:** seed import status before rendering steps ([#60](https://github.com/Julestblt/Stride/issues/60)) ([b808551](https://github.com/Julestblt/Stride/commit/b8085514b116171a9aefa4d1233cd44c86283157))
* **races:** keep map markers anchored on hover ([#212](https://github.com/Julestblt/Stride/issues/212)) ([2cde379](https://github.com/Julestblt/Stride/commit/2cde379a0c772a7d580dad3531ba5d9501a7bd5c))
* **races:** match the waypoints tab to the design board ([#214](https://github.com/Julestblt/Stride/issues/214)) ([8ba2b55](https://github.com/Julestblt/Stride/commit/8ba2b555f990d6737342baebe09b7e858a31e1d6))
* **settings:** use available desktop layout width ([#75](https://github.com/Julestblt/Stride/issues/75)) ([b40c38f](https://github.com/Julestblt/Stride/commit/b40c38f6db52d5da75ac7bc05bde2973236d544f))


### Documentation

* **267:** force the first release to 1.0.0 ([#274](https://github.com/Julestblt/Stride/issues/274)) ([54cd959](https://github.com/Julestblt/Stride/commit/54cd959ddfae964c9b3938b0e9fa8c53fdc38b58))
