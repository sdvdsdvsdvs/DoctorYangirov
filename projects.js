/*
 * ============================================================
 *  ДАННЫЕ ПРОЕКТОВ
 * ============================================================
 *
 *  Структура проекта:
 *  {
 *    id, title, category, year, tools, cover,
 *    hero: { type: 'image' | 'video' | 'embed', src, poster },
 *    blocks: [ ... ]
 *  }
 *
 *  Типы блоков:
 *  1)  { type: 'text', html: '<p>...</p>' }
 *  2)  { type: 'heading', text: '...' }
 *  3)  { type: 'subheading', text: '...' }
 *  4)  { type: 'image', src: '...', caption: '...' }
 *  5)  { type: 'image-row', images: [{src, caption}, {src, caption}] }
 *  6)  { type: 'image-row', columns: 3, images: [...] }
 *  7)  { type: 'carousel', images: [{src, caption}, ...] }
 *  8)  { type: 'video', src: '...', poster: '...', caption: '...' }
 *  9)  { type: 'video-row', videos: [{src, poster, caption}, {src, poster, caption}] }
 *  10) { type: 'embed', src: 'https://www.youtube.com/embed/XXXX', caption: '...' }
 *  11) { type: 'divider' }
 *  12) { type: 'quote', text: '...', author: '...' }
 *  13) { type: 'gallery', images: [{src, caption}, ...] }   // Pinterest-style masonry
 */

const PROJECTS = [
  {
    id: 1,
    title: 'Генерация ИИ-ролика для чая «Ричард»',
    category: 'Нейро-генерации',
    year: '2026',
    tools: 'Krea, ComfyUI, Photoshop, After Effects',
    cover: 'photos/project-1.jpg',

    blocks: [
      // ✅ Два видео в ряд в самом начале
      {
        type: 'video-row',
        videos: [
          {
            src: 'Projects/Richard/Final/Richard_listochki_30sec_CG_10.16_master_preview.mp4',
            caption: 'Финальный первый ролик про китайский чай'
          },
          {
            src: 'Projects/Richard/Final/Richard_bergamot_30sec_v2.14_CG_10.28_1.mp4',
            caption: 'Финальный второй ролик про бергамот'
          }
        ]
      },


      {
        type: 'text',
        html: '<p>Далее расскажу о том, какие передо мной стояли задачи, как я их решала, как я заменяла супервайзера на съемочной площадке, как я пыталась соединить в ролике видения разных людей на проекте и материализовать их абстрактные слова в картинку</p>'
      },

      { type: 'heading', text: 'Задача' },
      {
        type: 'text',
        html: '<p>Агентство хотело сюрреалистичный фантастический ролик, с отсылкой на британский юмор Монти Пайтон. Хотели видеть коллажность, быструю похожую на двукадровость анимацию будто в перекладке. Мы должны были оказаться в абсурдном мире где лев на чайной плантации будет органично смотреться</p>'
      },


 {
        type: 'text',
        html: '<p>Такие картинки были в агентском брифе, хотели ролик примерно в таком стиле</p>'
      },





{
        type: 'gallery',
        images: [
          { src: 'Projects/Richard/Agency_brief/image24.png' , caption: ''},
          { src: 'Projects/Richard/Agency_brief/image25.png', caption: '' },
          
          { src: 'Projects/Richard/Agency_brief/image27.png', caption: '' },
          
         
          { src: 'Projects/Richard/Agency_brief/image30.png', caption: '' },
          { src: 'Projects/Richard/Agency_brief/image31.png' , caption: ''},
          { src: 'Projects/Richard/Agency_brief/image32.png' , caption: ''},
          { src: 'Projects/Richard/Agency_brief/image33.png', caption: '' },
          { src: 'Projects/Richard/Agency_brief/image35.png', caption: '' },
        
          
          { src: 'Projects/Richard/Agency_brief/image39.png', caption: '' },
          { src: 'Projects/Richard/Agency_brief/image40.png' , caption: ''},
          { src: 'Projects/Richard/Agency_brief/image41.png', caption: '' },
          
          { src: 'Projects/Richard/Agency_brief/image45.png', caption: '' }, 
          { src: 'Projects/Richard/Agency_brief/image55.png', caption: '' },
        
        
        ]
      },


      { type: 'heading', text: 'Предсъемочный процесс' },
      { type: 'subheading', text: 'Технические тесты' },
      {
        type: 'text',
        html: '<p>На проекте нам предстояло менять хромакейный фон актеров на плантации. Также нужно было создать льва. Мы сделали техническую съемку чтобы попробовать в ней решить предстоящие задачи и понять процесс работы.</p>'
      },

{
        type: 'video-row',
        videos: [
          {
            src: 'Projects/Richard/test_01.mp4',
            caption: 'Технический тест на замену фона, релайт и добавление льва'
          },
          {
            src: 'Projects/Richard/test_02.mp4',
            caption: 'Технический тест на замену человека на льва'
          }
        ]
      },




      { type: 'subheading', text: 'Видение режиссера' },
      {
        type: 'text',
        html: '<p>Во время тендера я старалась попасть в видение режиссера. Ему не нравился "артхаус" брифа, он хотел делать сочную реалистичную коммерческую картинку, говорил что нужно много солнца, фотореализм, ему не нравилась желтизна, она ему казалось жухлой, он хотел зеленого. </p>'
      },


 {
        type: 'carousel',
        images: [
          { src: 'Projects/Richard/dir_tests/01.png', caption: 'Тесты чтобы попасть в видение режиссера' },
          { src: 'Projects/Richard/dir_tests/02.png', caption: 'Тесты чтобы попасть в видение режиссера' },
          { src: 'Projects/Richard/dir_tests/03.png', caption: 'Тесты чтобы попасть в видение режиссера' },
          { src: 'Projects/Richard/dir_tests/04.png', caption: 'Тесты чтобы попасть в видение режиссера' },
          { src: 'Projects/Richard/dir_tests/05.png', caption: 'Тесты чтобы попасть в видение режиссера' }
        ]
      },


 {
        type: 'text',
        html: '<p>В итоге удалось попасть в видение режиссера, ниже видео которые ему очень понравились. Но после того как мы выиграли тендер, агенство сказало что это далеко от брифа, надо делать в сюрреалистичном стиле. </p>'
      },




{
        type: 'video-row',
        videos: [
          {
            src: 'Projects/Richard/dir_test_01.mp4',
            caption: 'Стилевой референс на льва'
          },
          {
            src: 'Projects/Richard/dir_test_02.mp4',
            caption: 'Стилевой референс на полет'
          }
        ]
      },









      { type: 'subheading', text: 'Попытки попасть в видение агенства' },
      {
        type: 'text',
        html: '<p>Агенство говорило что нужен сюрреалистичный мир, коллажный, геометричный, со скульптурными облаками, с длинными контрастными тенями, чтобы по ощущению было похоже на этого художника, чтобы картинки по стилю были как их картинки из мудборда, чтобы читалась отсылка на монти пайтон. Главное было что с первого взгляда должно было понятно что картинка не принадлежит реальному миру а это мир абсурда, но при этом им всё же не нравился сильный отход от логики реального мира. Сложной задачей было нащупать нужный стиль, так как помимо картинок из брифа накидывалось много противоречивых абстрактных понятий и было сложно соединить весь массив запросов разных людей в одну картинку, я делала много стилевых тестов и комментарии по ним часто противоречили предыдущим запросам и было сложно.</p>'
      },



{
  type: 'gallery',
  images: [
    { src: 'Projects/Richard/Style_search/01.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/02.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/03.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/04.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/05.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/06.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/07.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/08.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/09.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/10.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/11.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/12.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/13.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/14.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/15.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/16.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/17.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/18.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/19.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/21.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/22.webp', caption: '' },
    { src: 'Projects/Richard/Style_search/23.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/24.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/25.jpg',  caption: '' },
    { src: 'Projects/Richard/Style_search/26.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/27.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/28.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/29.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/30.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/31.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/32.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/33.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/34.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/35.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/36.jpg',  caption: '' },
    { src: 'Projects/Richard/Style_search/37.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/38.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/39.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/40.jpeg', caption: '' },
    { src: 'Projects/Richard/Style_search/41.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/42.jpg',  caption: '' },
    { src: 'Projects/Richard/Style_search/43.jpg',  caption: '' },
    { src: 'Projects/Richard/Style_search/44.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/45.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/46.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/47.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/48.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/49.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/50.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/51.png',  caption: '' },
    { src: 'Projects/Richard/Style_search/52.png',  caption: '' },
  ]
},






  {
        type: 'text',
        html: '<p>В итоге в ходе многих кругов правок мы пришли к такому стилю. Это еще было до съемок</p>'
      },






      {
        type: 'image-row',
        columns: 3,
        images: [
          { src: 'Projects/Richard/preshoot_style/image 53.png', caption: '' },
         { src: 'Projects/Richard/preshoot_style/image 54.png', caption: '' },
         { src: 'Projects/Richard/preshoot_style/image 57.png', caption: '' },
        ]
      },



      {
        type: 'image-row',
        columns: 3,
        images: [
          { src: 'Projects/Richard/preshoot_style/image 51.png', caption: '' },
         { src: 'Projects/Richard/preshoot_style/image 55.png', caption: '' },
         { src: 'Projects/Richard/preshoot_style/image 56.png', caption: '' },
        ]
      },



      {
        type: 'image-row',
        columns: 3,
        images: [
          { src: 'Projects/Richard/preshoot_style/image 52.png', caption: '' },
         { src: 'Projects/Richard/preshoot_style/image 50.png', caption: '' },
         { src: 'Projects/Richard/preshoot_style/image 58.png', caption: '' },
        ]
      },



      { type: 'heading', text: 'Съемки' },


  {
        type: 'text',
        html: '<p>Потом начались съемки, на третий день съемок супервайзер уехал в отпуск и мне нужно было самой контролировать процесс съемок и говорить что нужно снять и как а что можно мы сгенерим. Еще на съемках я генерила фоны для съемочных материалов. Ракурсы на съемках отличались от ракурсов на раскадровке, поэтому нужно было оперативно генерить чтобы показать. Еще фоткала актеров с разных сторон, на случай если придется их генерить.</p>'
      },







{ type: 'image', src: 'Projects/Richard/shooting_photos/all.jpg', caption: '' },












  {
        type: 'text',
        html: '<p>Я брала плейбек и быстренько подставляла фон чтобы утвердить с агенстством расположение объектов в сцене, параллельно я правила общий план листиков, арт-директор и креативный директор давали разные комменты</p>'
      },






      {
        type: 'image-row',
        columns: 5,
        images: [
          { src: 'Projects/Richard/General_leaf_style/01.png', caption: '' },
         { src: 'Projects/Richard/General_leaf_style/02.png', caption: '' },
         { src: 'Projects/Richard/General_leaf_style/03.png', caption: '' },
         { src: 'Projects/Richard/General_leaf_style/04.png', caption: '' },
         { src: 'Projects/Richard/General_leaf_style/05.jpeg', caption: '' }
         
        ]
      },




      {
        type: 'image-row',
        columns: 2,
        images: [
          { src: 'Projects/Richard/playback/01.jpg', caption: '' },
         { src: 'Projects/Richard/playback/01_a.png', caption: '' }
         
        ]
      },


      {
        type: 'image-row',
        columns: 2,
        images: [
          { src: 'Projects/Richard/playback/02.jpg', caption: '' },
         { src: 'Projects/Richard/playback/02_a.jpeg', caption: '' }
         
        ]
      },

{
        type: 'image-row',
        columns: 2,
        images: [
          { src: 'Projects/Richard/playback/03.jpg', caption: '' },
         { src: 'Projects/Richard/playback/03_a.png', caption: '' }
         
        ]
      },


{
        type: 'image-row',
        columns: 2,
        images: [
          { src: 'Projects/Richard/playback/04.jpg', caption: '' },
         { src: 'Projects/Richard/playback/04_a.png', caption: '' }
         
        ]
      },


{
        type: 'image-row',
        columns: 2,
        images: [
          { src: 'Projects/Richard/playback/05.jpg', caption: '' },
         { src: 'Projects/Richard/playback/05_a.png', caption: '' }
         
        ]
      },





      { type: 'heading', text: 'После съемок' },








  {
        type: 'text',
        html: '<p>Потом сразу после съемок за один день я собрала в драфте все сцены для двух роликов чтобы клиенту было проще утверждать монтаж </p>'
      },


{
        type: 'video-row',
        videos: [
          {
            src: 'Projects/Richard/One_monday/Richard_05.09_list.mp4',
            caption: 'Драфтовый монтаж листиков'
          },
          {
            src: 'Projects/Richard/One_monday/Richard_05.09_Bergamot.mp4',
            caption: 'Драфтовый монтаж бергамота'
          }
        ]
      },





  {
        type: 'text',
        html: '<p>Изначально супервайзер с арт-директором договорились что после съемок мы сделаем 3д сцены где утвердим расположение объектов, потом утвердим статику и из нее будем делать видео. Но после съемок супервайзер и арт-директор оба ушли на две недели в отпуск, а креативный директор хотел смотреть сразу всё в движении в монтаже. Было очень сложно, пайплайн сложился таким образом что приходилось каждый день просто отдавать какие-то кадры без утверждения стиля и статики, продюссеры торопили и хотели просто показывать что-то и много каждый день. В итоге промежуточный результат получился очень посредственным.  </p>'
      },


  {
        type: 'text',
        html: '<p>Но потом вернулся арт-директор и дал наконец-то консолидированные комментарии. Я снова начала искать стиль. В итоге удалось получить такую картинку которая очень понравилась агенству и я начала выправлять по ней остальной ролик</p>'
      },




{ type: 'image', src: 'Projects/Richard/Benchmark_style.png', caption: '' },




  {
        type: 'text',
        html: '<pДалее коллеги сделали 3д сцены по которым я генерила фоны для остальных сцен</p>'
      },


      







      { type: 'heading', text: 'История самых интересных шотов' },




{
        type: 'video-row',
        videos: [
          {
            src: 'Projects/Richard/dir_test_01.mp4',
            caption: 'Стилевой референс на льва'
          },
          {
            src: 'Projects/Richard/dir_test_01.mp4',
            caption: 'Стилевой референс на льва'
          },
          {
            src: 'Projects/Richard/dir_test_02.mp4',
            caption: 'Стилевой референс на полет'
          }
        ]
      },



{
        type: 'video-row',
        videos: [
          {
            src: 'Projects/Richard/dir_test_01.mp4',
            caption: 'Стилевой референс на льва'
          },
          {
            src: 'Projects/Richard/dir_test_01.mp4',
            caption: 'Стилевой референс на льва'
          },
          {
            src: 'Projects/Richard/dir_test_02.mp4',
            caption: 'Стилевой референс на полет'
          }
        ]
      },



 { type: 'heading', text: 'Отзывы' },

{
        type: 'image-row',
        columns: 2,
        images: [
          { src: 'Projects/Richard/playback/05.jpg', caption: '' },
         { src: 'Projects/Richard/playback/05_a.png', caption: '' }
         
        ]
      },






      { type: 'heading', text: 'Баннеры' },



{
        type: 'video-row',
        videos: [
          {
            src: 'Projects/Richard/dir_test_01.mp4',
            caption: 'Стилевой референс на льва'
          },
         
          {
            src: 'Projects/Richard/dir_test_02.mp4',
            caption: 'Стилевой референс на полет'
          }
        ]
      },








      


      { type: 'divider' },
    



      { type: 'heading', text: 'Смешные картинки льва' },

{
        type: 'gallery',
        images: [
          { src: 'Projects/Richard/Agency_brief/image24.png' , caption: ''},
          { src: 'Projects/Richard/Agency_brief/image25.png', caption: '' },
          
          { src: 'Projects/Richard/Agency_brief/image27.png', caption: '' },
          
         
          { src: 'Projects/Richard/Agency_brief/image30.png', caption: '' },
          { src: 'Projects/Richard/Agency_brief/image31.png' , caption: ''},
          { src: 'Projects/Richard/Agency_brief/image32.png' , caption: ''},
          { src: 'Projects/Richard/Agency_brief/image33.png', caption: '' },
          { src: 'Projects/Richard/Agency_brief/image35.png', caption: '' },
        
          
          { src: 'Projects/Richard/Agency_brief/image39.png', caption: '' },
          { src: 'Projects/Richard/Agency_brief/image40.png' , caption: ''},
          { src: 'Projects/Richard/Agency_brief/image41.png', caption: '' },
          
          { src: 'Projects/Richard/Agency_brief/image45.png', caption: '' }, 
          { src: 'Projects/Richard/Agency_brief/image55.png', caption: '' },
        
        
        ]
      },




    ]
  },












  {
    id: 2,
    title: 'Liquid Transitions',
    category: 'Motion Graphics',
    year: '2025',
    tools: 'After Effects, Illustrator',
    cover: 'photos/project-2.jpg',
    hero: { type: 'embed', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    blocks: [
      { type: 'heading', text: 'About the project' },
      {
        type: 'text',
        html: '<p>A fluid 2D animation loop designed as an opener for an electronic music festival. Smooth morphing shapes, vibrant colour shifts, and a hypnotic rhythm reflect the festival\'s experimental vibe.</p>'
      },
      { type: 'subheading', text: 'Style frames' },
      {
        type: 'image-row',
        images: [
          { src: 'photos/project-2.jpg', caption: 'Style frame 01' },
          { src: 'photos/project-2.jpg', caption: 'Style frame 02' }
        ]
      },
      { type: 'heading', text: 'Animation breakdown' },
      {
        type: 'text',
        html: '<p>The loop was built in After Effects using shape layers and a custom <code>wiggle</code> expression driven by audio amplitude. Colour was animated with a gradient ramp tied to the beat.</p>'
      },
      {
        type: 'carousel',
        images: [
          { src: 'photos/project-2.jpg', caption: 'Shape layers' },
          { src: 'photos/project-2.jpg', caption: 'Audio-driven wiggle' },
          { src: 'photos/project-2.jpg', caption: 'Gradient ramp' }
        ]
      }
    ]
  },

  {
    id: 3,
    title: 'Aetherborne',
    category: 'Concept',
    year: '2025',
    tools: 'Photoshop, Procreate',
    cover: 'photos/project-3.jpg',
    hero: { type: 'image', src: 'photos/project-3.jpg' },
    blocks: [
      { type: 'heading', text: 'World-building concept' },
      {
        type: 'text',
        html: '<p>World-building concept for a floating-island fantasy universe. Includes hero character sketches, environmental mood paintings, and a style guide for a potential animated series or game.</p>'
      },
      { type: 'subheading', text: 'Character sketches' },
      {
        type: 'image-row',
        columns: 3,
        images: [
          { src: 'photos/project-3.jpg', caption: 'Hero — front view' },
          { src: 'photos/project-3.jpg', caption: 'Hero — side view' },
          { src: 'photos/project-3.jpg', caption: 'Hero — back view' }
        ]
      },
      { type: 'subheading', text: 'Environment mood paintings' },
      { type: 'image', src: 'photos/project-3.jpg', caption: 'Floating island at dawn' }
    ]
  },

  {
    id: 4,
    title: 'Atelier Mono',
    category: 'Web Design',
    year: '2024',
    tools: 'Figma, HTML/CSS',
    cover: 'photos/project-4.jpg',
    hero: { type: 'image', src: 'photos/project-4.jpg' },
    blocks: [
      { type: 'heading', text: 'Overview' },
      {
        type: 'text',
        html: '<p>A minimalist online portfolio for a fine art photographer. The design uses a strict monochrome palette with subtle grid-based layouts, putting all focus on the large-format photographs.</p>'
      },
      { type: 'image', src: 'photos/project-4.jpg', caption: 'Homepage layout' },
      { type: 'subheading', text: 'Process' },
      {
        type: 'text',
        html: '<p>The wireframes were tested with three photographers to make sure the gallery navigation felt invisible. The final grid adapts to photo orientation automatically.</p>'
      },
      {
        type: 'image-row',
        images: [
          { src: 'photos/project-4.jpg', caption: 'Wireframe' },
          { src: 'photos/project-4.jpg', caption: 'Final UI' }
        ]
      }
    ]
  },

  {
    id: 5,
    title: 'Oxidized Copper',
    category: 'Textures for 3D',
    year: '2025',
    tools: 'Substance Designer, Blender',
    cover: 'photos/project-5.jpg',
    hero: { type: 'image', src: 'photos/project-5.jpg' },
    blocks: [
      { type: 'heading', text: 'Material study' },
      {
        type: 'text',
        html: '<p>Procedural and hand-painted copper material with realistic verdigris patina. Optimized for architectural visualizations, includes roughness and height maps for stunning close-ups.</p>'
      },
      {
        type: 'carousel',
        images: [
          { src: 'photos/project-5.jpg', caption: 'Node graph' },
          { src: 'photos/project-5.jpg', caption: 'Verdigris mask' },
          { src: 'photos/project-5.jpg', caption: 'Final material' }
        ]
      }
    ]
  },

  {
    id: 6,
    title: 'Pulse Infographics',
    category: 'Motion Graphics',
    year: '2025',
    tools: 'After Effects, Illustrator',
    cover: 'photos/project-6.jpg',
    hero: { type: 'embed', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    blocks: [
      { type: 'heading', text: 'Explainer video' },
      {
        type: 'text',
        html: '<p>Data-driven motion graphics for a fintech explainer video. Clean, geometric shapes animate in sync with voiceover, making complex statistics accessible and visually engaging.</p>'
      },
      { type: 'image', src: 'photos/project-6.jpg', caption: 'Storyboard frame' }
    ]
  },

  {
    id: 7,
    title: 'Neon Bazaar',
    category: 'Concept',
    year: '2024',
    tools: 'Photoshop, Blender',
    cover: 'photos/project-7.jpg',
    hero: { type: 'image', src: 'photos/project-7.jpg' },
    blocks: [
      { type: 'heading', text: 'Environment design' },
      {
        type: 'text',
        html: '<p>Cyberpunk marketplace environment. Keyframe illustrations explore lighting, vendor stalls, and crowd flow. A complete visual blueprint for a short film or game level.</p>'
      },
      {
        type: 'carousel',
        images: [
          { src: 'photos/project-7.jpg', caption: 'Keyframe 01' },
          { src: 'photos/project-7.jpg', caption: 'Keyframe 02' },
          { src: 'photos/project-7.jpg', caption: 'Lighting study' }
        ]
      }
    ]
  },

  {
    id: 8,
    title: 'Ceramica Studio',
    category: 'Web Design',
    year: '2024',
    tools: 'Figma, Shopify',
    cover: 'photos/project-8.jpg',
    hero: { type: 'image', src: 'photos/project-8.jpg' },
    blocks: [
      { type: 'heading', text: 'E-commerce design' },
      {
        type: 'text',
        html: '<p>E-commerce design for an artisanal pottery brand. Earthy tones, product-first layout, and a smooth shopping experience that feels as tactile as the ceramics themselves.</p>'
      },
      {
        type: 'image-row',
        images: [
          { src: 'photos/project-8.jpg', caption: 'Product page' },
          { src: 'photos/project-8.jpg', caption: 'Checkout flow' }
        ]
      }
    ]
  }
];

window.PROJECTS = PROJECTS;