/* The living map: one ranch day with a herd that grazes, walks to water, rests in the shade and chews cud.
   Every position is worked out once from a fixed seed, so the icons, the counts and the heat map always agree.
   Runs only while it is on screen. With reduced motion it stands still and the slider still works. */
(function () {
  var A = {"cattle":{"stand":{"d":"M2.5 44.5L4.0 42.1L4.7 42.3L6.7 45.9L9.6 49.1L15.0 85.5L16.2 87.4L19.2 88.3L21.4 88.0L24.0 88.3L25.5 87.7L26.5 86.3L26.5 84.2L24.8 81.8L23.6 67.5L27.3 56.1L28.7 55.2L38.0 57.5L41.2 57.4L50.7 55.6L51.7 56.0L52.3 57.2L51.4 84.8L51.8 86.4L53.3 87.7L56.0 88.3L57.8 87.8L58.9 86.5L59.1 84.6L58.0 82.0L59.6 67.8L60.1 66.2L61.4 65.7L62.4 66.3L63.0 67.7L64.1 85.9L65.8 87.7L69.3 88.2L71.0 87.1L71.7 85.2L71.4 83.9L70.2 81.9L70.3 67.0L69.4 51.3L73.3 47.4L76.1 42.2L81.1 38.5L83.4 36.2L93.0 41.1L95.8 41.1L98.3 39.7L99.7 37.0L99.8 35.2L99.3 33.5L90.7 23.8L93.9 21.3L98.4 21.2L98.9 20.4L98.4 19.8L93.5 18.7L87.1 20.6L84.0 19.3L81.5 14.0L80.6 13.5L76.6 15.7L77.5 21.2L74.4 22.2L63.2 22.0L38.1 24.5L16.1 25.0L11.2 26.4L5.4 30.9L-0.5 43.7L-0.5 61.9L-1.6 69.2L-0.8 70.8L0.8 71.6L2.7 71.0L3.6 69.2L2.5 61.8Z","eye":[86.9,27.2],"cud":""},"walk":{"d":"M2.4 44.6L4.1 42.1L4.7 42.3L6.2 45.2L8.1 47.6L8.3 48.5L6.5 66.2L-0.0 84.3L0.2 86.1L1.4 87.6L5.0 88.3L6.2 87.9L7.2 86.9L7.7 85.3L7.3 82.8L13.4 68.8L17.5 61.9L18.8 61.3L20.0 62.0L22.5 68.1L26.2 86.3L28.3 87.9L30.7 88.3L32.3 87.8L33.4 86.6L33.7 85.0L33.3 83.6L31.7 81.7L29.8 67.1L30.5 56.9L31.9 56.1L36.8 57.3L40.0 57.5L50.6 55.7L51.5 56.0L52.1 57.0L51.9 66.0L42.2 83.7L41.9 85.4L42.7 87.0L44.0 87.8L46.6 88.3L48.0 88.0L49.1 87.0L49.7 85.7L49.7 83.3L58.8 68.8L61.2 60.4L61.7 59.7L62.7 59.4L63.8 60.1L68.4 68.3L74.3 86.4L76.0 87.8L79.2 88.2L81.2 86.9L81.6 84.6L81.1 83.3L79.3 81.5L71.1 50.0L73.9 46.6L75.7 43.3L82.6 38.7L93.0 44.1L95.8 44.1L98.2 42.8L99.7 40.0L99.8 38.2L99.3 36.5L90.7 26.8L93.9 24.3L98.4 24.2L98.9 23.4L98.4 22.8L93.5 21.7L87.1 23.6L84.0 22.3L81.6 17.0L80.7 16.5L76.5 18.8L77.3 23.0L76.7 23.7L63.2 22.0L38.1 24.5L16.1 25.0L11.3 26.3L9.1 27.7L5.4 30.9L-0.4 43.6L-3.6 68.8L-3.1 70.6L-1.5 71.6L0.5 71.2L1.6 69.5L0.5 61.9Z","eye":[86.9,30.2],"cud":""},"graze":{"d":"M2.5 44.5L4.0 42.1L4.7 42.3L6.2 45.3L9.3 49.0L10.7 67.1L10.9 85.3L11.6 86.9L13.2 87.9L16.5 88.2L17.8 87.4L18.5 86.2L18.6 84.4L17.3 81.7L17.8 72.5L18.2 71.7L19.2 71.3L20.6 72.1L26.7 87.0L28.0 87.8L30.8 88.3L32.3 87.8L33.4 86.6L33.5 84.2L31.2 81.7L26.5 66.8L28.5 56.6L29.7 55.6L35.7 57.2L38.9 57.5L50.5 55.7L51.8 56.3L52.1 57.3L51.9 66.7L49.9 85.1L51.1 87.4L54.0 88.2L56.2 87.9L57.6 86.0L57.6 84.5L56.7 81.9L59.2 67.7L60.3 63.7L61.2 62.8L62.2 62.8L62.9 63.4L64.8 68.0L69.2 86.2L70.6 87.7L73.1 88.3L75.6 87.6L76.4 86.4L76.7 85.1L76.3 83.6L74.6 81.5L72.0 65.9L72.6 64.3L73.7 64.1L74.7 64.8L77.3 68.6L78.7 72.7L87.7 84.9L89.1 86.0L91.1 86.7L93.2 86.5L95.1 85.6L96.5 84.0L97.2 82.0L97.0 79.9L93.4 68.6L97.2 67.8L101.4 69.4L102.2 68.9L102.0 68.2L98.1 65.2L91.7 64.5L89.9 62.7L89.0 60.1L88.9 55.8L87.3 54.8L84.3 46.1L74.8 30.8L72.7 27.8L70.5 25.7L67.9 24.1L65.1 23.0L60.0 22.5L38.1 24.5L16.1 25.0L12.1 26.0L9.1 27.7L5.4 31.0L-0.5 43.7L-0.5 61.9L-1.6 69.2L-0.8 70.8L0.8 71.6L2.7 71.0L3.6 69.2L2.5 61.8Z","eye":[88.4,70.3],"cud":""},"lie":{"d":"M3.5 72.1L4.5 72.0L7.2 76.5L11.4 79.9L15.3 87.3L16.3 88.0L22.0 88.4L41.8 88.0L66.0 88.0L68.0 88.4L84.7 88.0L86.3 87.3L87.2 86.0L87.5 84.4L87.0 82.8L82.4 78.0L76.0 74.9L75.5 74.0L75.8 72.7L83.5 66.2L93.0 71.1L95.8 71.1L98.2 69.8L99.7 67.0L99.8 65.2L99.3 63.5L90.7 53.8L93.9 51.3L98.4 51.2L98.9 50.4L98.4 49.8L93.5 48.7L87.1 50.6L84.0 49.3L81.5 44.0L80.6 43.5L76.6 45.7L77.5 51.2L74.4 52.2L63.2 52.0L38.1 54.5L16.1 55.0L12.1 56.0L9.1 57.7L6.7 60.1L-0.6 72.8L-0.4 82.8L5.8 87.1L7.5 87.4L8.6 86.8L9.2 85.9L9.4 84.7L8.9 83.5L2.6 80.6L2.6 73.6Z","eye":[86.9,57.2],"cud":""},"cud":{"d":"M3.5 72.1L4.5 72.0L7.2 76.5L11.4 79.9L15.3 87.3L16.3 88.0L22.0 88.4L41.8 88.0L66.0 88.0L68.0 88.4L84.6 88.0L86.1 87.4L87.1 86.2L87.5 84.6L87.2 83.1L82.6 78.1L75.8 74.7L75.5 73.6L76.4 70.4L81.7 63.7L83.8 59.9L93.2 62.2L95.6 62.1L97.3 61.4L98.7 59.9L99.5 57.9L99.5 55.9L98.9 54.2L97.8 52.8L87.7 46.1L87.8 45.4L90.1 42.9L94.5 41.6L94.9 41.1L94.6 40.4L89.2 40.4L83.5 43.8L80.1 43.3L76.5 38.8L75.6 38.5L72.0 41.8L74.3 47.3L70.1 50.0L60.2 52.5L38.1 54.5L15.3 55.1L12.1 56.0L9.1 57.7L5.4 62.0L-0.6 72.9L-0.4 82.8L5.8 87.1L7.6 87.3L8.7 86.7L9.3 85.8L8.9 83.5L2.6 80.6L2.6 73.6Z","eye":[84.8,50.3],"cud":"M103.7 51.9q4.0 5.0 0 10.0M110.2 49.9q5.0 7.0 0 14.0"}},"sheep":{"stand":{"d":"M4.0 40.4L5.4 43.7L3.6 45.1L2.7 46.7L2.9 49.8L4.2 51.6L6.8 53.0L6.2 56.4L7.5 59.2L9.9 60.5L13.2 60.2L14.6 63.4L17.3 65.3L20.4 85.9L21.5 87.5L24.3 88.3L26.2 87.9L28.8 88.3L30.1 87.8L31.0 86.7L31.0 84.7L29.3 82.5L27.7 70.9L29.5 65.8L30.8 64.9L33.0 67.2L35.1 67.9L37.3 67.6L39.8 65.8L42.5 68.0L45.2 68.2L47.2 67.3L49.0 65.4L52.0 67.1L52.2 69.7L50.9 85.8L52.2 87.6L55.0 88.3L56.7 87.7L57.7 86.2L57.5 84.8L56.4 82.5L57.7 70.7L58.7 66.9L59.6 65.8L61.0 66.0L62.9 70.5L63.5 86.1L64.8 87.7L67.7 88.3L69.5 87.5L70.2 85.7L69.9 84.5L68.6 82.6L68.4 69.8L67.7 63.0L68.3 62.6L70.8 62.7L72.8 61.8L74.3 59.5L74.4 56.2L77.4 55.4L79.3 53.5L79.7 50.5L78.1 47.3L80.6 44.5L80.9 42.7L80.5 40.6L80.7 40.1L81.4 39.9L88.1 42.7L89.9 42.9L92.3 41.6L93.1 40.3L93.3 38.7L92.1 36.2L83.2 27.2L81.0 25.9L78.6 25.6L76.2 26.1L71.1 23.9L70.4 24.2L69.2 26.0L65.4 25.0L62.0 26.6L60.2 24.4L58.2 23.5L55.9 23.6L53.2 25.2L51.4 23.3L49.8 22.4L47.2 22.4L44.3 24.2L41.9 22.0L39.7 21.4L37.2 22.2L35.0 24.8L32.5 23.6L30.3 23.5L28.2 24.4L26.4 26.9L24.0 25.9L21.8 25.8L19.4 27.0L17.8 29.5L14.4 28.5L11.8 29.3L10.1 31.3L9.7 34.7L6.3 35.4L4.4 37.3Z","eye":[82.9,32.0],"cud":""},"walk":{"d":"M4.0 40.4L5.4 43.7L3.6 45.1L2.7 46.7L2.9 49.8L4.2 51.6L6.8 53.0L6.2 56.4L7.5 59.2L9.9 60.5L13.1 60.1L13.7 61.7L12.5 69.6L5.5 84.7L5.6 86.3L6.6 87.6L9.8 88.3L11.7 87.2L12.2 85.8L11.9 83.4L17.5 72.0L22.3 65.1L22.9 64.8L26.2 66.7L28.3 71.1L31.5 86.1L33.0 87.8L36.5 88.1L37.7 87.2L38.2 85.8L37.8 84.4L36.1 82.3L33.9 70.3L34.2 68.0L37.3 67.6L39.8 65.8L42.5 68.0L45.2 68.2L47.2 67.3L49.0 65.4L51.8 67.2L51.6 69.4L41.5 84.7L41.5 86.2L42.3 87.4L45.8 88.3L47.8 87.1L48.3 83.9L57.0 71.3L58.8 65.7L59.4 65.4L62.2 66.0L64.4 65.3L64.9 65.7L68.4 71.2L73.8 86.7L75.0 87.8L77.6 88.3L79.6 87.3L80.1 85.1L79.5 84.0L77.8 82.5L71.4 62.8L73.1 61.5L74.1 60.0L74.4 56.2L77.4 55.4L79.3 53.5L79.7 50.5L78.1 47.3L80.2 45.3L81.0 43.2L81.7 43.1L88.1 45.7L89.9 45.9L92.3 44.6L93.3 42.0L92.3 39.4L83.5 30.5L81.4 29.1L79.0 28.6L76.2 29.1L71.5 26.9L69.9 27.1L68.1 25.5L66.4 25.0L64.5 25.2L61.9 26.6L60.2 24.4L57.7 23.4L55.5 23.7L53.1 25.2L51.1 23.0L49.0 22.3L46.8 22.6L44.3 24.2L42.3 22.2L39.7 21.4L37.2 22.2L35.0 24.8L32.5 23.6L30.3 23.5L28.2 24.4L26.4 26.9L24.0 25.9L21.8 25.8L19.4 27.0L17.8 29.5L14.4 28.5L11.8 29.3L10.1 31.3L9.7 34.7L6.3 35.4L4.4 37.3Z","eye":[82.9,35.0],"cud":""},"graze":{"d":"M4.0 40.4L5.4 43.7L3.1 45.9L2.6 48.5L3.9 51.3L6.8 53.0L6.2 55.9L6.7 58.1L7.8 59.5L9.4 60.3L13.3 60.2L14.3 63.0L16.3 65.0L16.6 70.5L16.4 85.6L16.9 86.9L17.9 87.7L21.2 88.2L22.4 87.6L23.1 86.5L23.1 84.9L21.7 82.4L22.2 71.8L22.6 70.9L23.6 70.5L25.0 71.4L32.0 87.0L33.1 87.8L35.4 88.3L37.5 87.5L38.1 86.2L38.0 84.8L35.7 82.5L30.6 69.8L31.6 66.5L34.2 67.8L36.0 67.9L37.7 67.4L39.8 65.8L41.8 67.6L43.8 68.3L46.5 67.8L49.0 65.4L51.9 67.3L49.4 85.3L49.9 86.9L51.1 87.8L54.2 88.2L55.3 87.6L56.0 86.6L56.1 85.1L55.2 82.6L57.4 70.5L58.7 65.9L59.2 65.4L62.8 66.4L64.8 71.1L68.5 86.2L69.7 87.6L73.2 88.2L74.5 87.5L75.2 86.2L74.8 84.4L73.0 82.5L71.2 74.1L71.3 73.0L72.2 72.2L72.9 72.5L73.9 74.4L82.7 84.8L84.1 85.4L85.9 85.3L87.3 84.6L88.4 83.3L88.6 80.5L85.1 68.4L83.7 66.1L80.3 52.2L79.3 49.2L78.1 47.5L80.6 44.5L80.7 41.4L79.3 39.2L76.8 37.9L77.5 34.3L76.5 31.8L74.2 30.3L70.8 30.3L69.9 27.4L68.0 25.5L65.0 25.1L62.0 26.6L59.8 24.2L57.3 23.4L55.5 23.7L53.2 25.2L51.1 23.0L48.9 22.3L46.8 22.6L44.3 24.2L42.3 22.2L39.7 21.4L37.2 22.2L35.0 24.8L32.1 23.5L29.4 23.7L27.9 24.7L26.3 27.0L23.6 25.8L21.4 25.9L19.4 27.0L17.8 29.5L14.3 28.5L12.6 28.9L11.1 29.9L10.0 31.8L9.7 34.7L6.3 35.4L4.3 37.7Z","eye":[82.4,72.3],"cud":""},"lie":{"d":"M4.0 62.4L5.4 65.7L3.9 66.8L2.9 68.3L2.6 70.9L3.9 73.3L6.8 75.0L6.3 78.8L7.8 81.5L10.3 82.5L13.2 82.2L14.6 85.4L16.8 86.9L19.7 86.9L21.1 88.0L24.5 88.0L26.4 88.5L31.6 88.0L33.4 89.4L35.5 90.0L37.7 89.4L39.6 88.0L40.3 88.1L42.1 89.8L44.3 90.3L46.5 89.8L48.6 88.0L49.9 88.0L53.1 89.2L56.3 88.0L84.0 87.4L85.7 85.9L85.9 83.7L85.2 82.5L81.2 78.9L78.4 77.4L79.8 73.4L78.4 69.3L80.2 68.2L88.3 72.3L89.9 72.6L91.4 72.3L92.6 71.5L93.7 68.9L93.0 66.3L84.2 56.2L81.2 54.7L77.5 54.9L75.8 53.2L74.2 52.3L70.9 52.4L69.7 49.1L67.7 47.4L65.0 47.1L62.0 48.6L59.8 46.2L57.3 45.4L55.5 45.7L53.2 47.2L51.1 45.0L48.9 44.3L46.8 44.6L44.3 46.2L42.3 44.2L39.8 43.4L37.2 44.2L35.0 46.8L32.5 45.6L30.3 45.5L28.2 46.4L26.4 48.9L24.0 47.9L21.8 47.8L19.4 49.0L17.8 51.5L14.4 50.5L11.8 51.3L10.1 53.3L9.7 56.7L6.3 57.4L4.4 59.3Z","eye":[83.9,61.2],"cud":""},"cud":{"d":"M4.0 62.4L5.4 65.7L3.9 66.8L2.9 68.3L2.6 70.9L3.9 73.3L6.8 75.0L6.3 78.9L7.0 80.5L8.2 81.8L10.3 82.5L13.2 82.2L14.1 84.7L15.6 86.3L17.3 87.0L19.8 86.9L21.1 88.0L24.5 88.0L26.8 88.6L29.1 88.0L31.5 88.0L33.4 89.4L35.5 90.0L37.3 89.6L40.0 88.0L42.1 89.8L44.7 90.3L46.5 89.8L48.6 88.0L49.9 88.0L53.1 89.2L56.3 88.0L83.0 87.6L84.6 87.1L85.9 85.2L85.5 83.0L81.1 78.8L78.3 77.3L79.5 75.1L79.8 73.3L79.5 71.6L78.1 69.2L80.6 66.5L81.0 62.4L90.2 63.9L92.5 62.4L93.3 59.8L92.9 58.3L92.0 57.1L80.0 48.9L77.2 48.7L74.1 49.7L65.9 47.0L64.1 47.3L62.0 48.6L60.2 46.4L58.2 45.5L55.9 45.6L53.2 47.2L51.4 45.3L49.8 44.4L47.2 44.4L44.3 46.2L41.9 44.0L39.3 43.5L36.9 44.5L35.0 46.8L32.5 45.6L30.3 45.5L28.2 46.4L26.4 48.9L24.0 47.9L21.8 47.8L19.4 49.0L17.8 51.5L14.4 50.5L11.8 51.3L10.1 53.3L9.7 56.7L6.3 57.4L4.4 59.3Z","eye":[81.8,54.3],"cud":"M97.5 55.1q4.0 5.0 0 10.0M104.0 53.1q5.0 7.0 0 14.0"}},"goats":{"stand":{"d":"M17.0 34.3L14.2 35.4L8.1 30.5L6.9 30.5L6.0 31.4L6.2 32.9L11.4 39.3L10.5 43.3L10.8 46.7L12.2 49.8L14.9 53.0L19.6 85.9L20.3 87.3L23.3 88.3L25.3 87.9L27.7 88.3L29.0 87.8L29.9 86.7L29.8 84.9L28.1 82.9L26.6 70.0L30.6 59.0L31.9 58.6L37.3 60.2L40.8 60.5L50.1 58.2L51.2 58.7L51.6 59.8L50.1 85.5L50.5 86.8L51.6 87.8L54.1 88.3L55.5 87.9L56.3 86.8L56.4 85.2L55.2 83.0L56.6 69.8L57.8 65.1L59.2 64.3L60.5 65.1L62.0 69.6L62.8 86.5L63.5 87.4L64.6 88.0L66.9 88.3L68.3 87.6L69.0 85.7L67.4 82.9L67.3 69.0L65.7 53.3L69.7 48.4L75.0 35.3L79.6 31.8L82.9 33.0L85.0 32.7L86.3 31.5L86.9 29.9L86.2 27.6L78.7 19.2L79.6 9.5L76.0 1.1L75.2 0.9L74.8 1.5L76.8 9.7L75.3 15.9L71.5 16.2L68.6 17.7L64.6 16.7L63.9 16.9L62.7 21.6L63.2 22.2L65.8 22.8L66.0 23.8L64.1 26.4L56.5 31.1L39.2 33.5L19.7 33.6Z","eye":[76.9,22.1],"cud":""},"walk":{"d":"M17.0 34.3L14.2 35.4L8.1 30.5L6.9 30.5L6.0 31.4L6.2 32.9L11.4 39.3L10.6 42.7L10.7 46.0L11.6 48.7L13.9 52.4L11.6 68.7L4.7 84.9L4.7 86.3L5.5 87.5L8.7 88.3L10.6 87.3L11.0 85.9L10.6 83.6L16.5 71.0L21.7 63.1L23.0 62.4L24.2 63.2L27.5 70.3L30.9 86.7L32.4 87.9L34.6 88.3L35.9 87.9L36.8 86.9L37.0 85.7L36.6 84.5L35.0 82.8L32.8 69.6L33.3 60.3L34.6 59.5L38.3 60.4L41.7 60.4L49.9 58.2L50.9 58.7L51.4 59.6L50.9 68.2L40.9 84.5L40.6 86.0L41.3 87.3L42.3 87.9L44.6 88.3L45.7 88.0L46.6 87.3L47.0 84.0L56.0 70.4L58.8 60.5L60.2 59.5L61.5 60.2L67.4 70.2L73.0 86.9L74.1 87.8L76.4 88.3L77.6 88.1L78.5 87.4L79.0 86.3L78.9 85.2L76.7 82.9L72.5 68.3L67.0 52.7L67.2 51.8L69.7 48.3L73.9 39.2L79.5 34.8L82.6 35.9L84.2 36.0L85.9 35.0L86.9 33.3L86.8 32.0L86.2 30.6L78.7 22.2L79.6 12.5L75.9 4.0L75.2 3.9L74.8 4.6L76.8 12.8L75.4 18.8L74.9 19.2L71.4 19.2L68.6 20.7L64.6 19.7L63.9 19.9L62.7 24.4L63.2 25.1L65.4 25.9L65.4 26.6L64.5 27.4L55.8 31.3L39.0 33.5L19.7 33.6Z","eye":[76.9,25.1],"cud":""},"graze":{"d":"M7.3 30.4L6.2 31.1L6.0 32.5L11.4 39.3L10.5 43.3L10.8 46.7L11.9 49.3L14.7 52.9L15.7 69.5L15.6 85.7L16.7 87.6L20.0 88.3L21.2 87.7L21.9 86.6L21.9 85.1L20.5 82.7L21.1 70.4L21.6 69.5L22.5 69.2L23.9 70.0L31.1 87.1L32.2 87.9L34.6 88.3L35.8 87.9L36.7 87.1L36.8 85.0L34.5 82.9L29.5 69.3L31.4 60.0L32.7 58.9L37.3 60.2L40.0 60.5L42.7 60.2L49.7 58.3L51.2 58.9L50.9 68.9L48.6 85.5L49.0 86.9L50.0 87.8L53.1 88.2L54.1 87.7L54.9 86.7L54.9 85.3L53.9 83.1L56.2 69.8L58.1 63.0L59.3 62.0L60.8 62.8L63.8 69.8L67.7 86.3L68.6 87.5L72.3 88.2L73.5 87.4L74.0 86.0L73.2 84.0L71.9 82.8L69.0 68.6L68.5 65.2L68.8 64.4L69.7 63.9L70.8 64.2L71.1 65.8L72.9 67.4L74.0 69.2L74.6 72.7L78.3 77.5L78.1 78.2L73.9 82.4L73.9 83.1L81.7 81.7L84.0 84.2L86.1 84.9L87.6 84.5L88.9 83.4L89.4 80.8L86.3 70.0L91.4 61.7L91.8 52.4L91.2 52.0L90.5 52.5L88.7 60.7L84.9 65.5L84.1 65.6L83.2 64.8L78.7 50.4L70.7 37.1L67.8 34.2L62.9 31.7L58.9 31.0L39.2 33.5L19.7 33.6L17.6 34.1L14.5 35.5L8.4 30.7Z","eye":[83.4,71.8],"cud":""},"lie":{"d":"M17.0 61.3L14.2 62.4L8.1 57.5L6.9 57.5L6.0 58.4L6.2 59.9L11.4 66.4L10.5 71.1L11.6 75.6L13.5 78.4L16.2 80.5L19.3 87.3L20.6 88.0L67.8 88.0L69.2 87.6L82.9 87.3L84.0 86.5L84.7 85.4L84.7 84.0L84.1 82.8L79.8 78.7L71.4 74.5L70.9 72.9L73.9 68.9L74.8 69.3L74.4 70.9L75.1 71.4L81.2 67.0L84.6 68.3L86.7 68.1L88.1 66.9L88.6 65.2L87.9 62.9L80.7 54.4L82.0 44.7L78.8 36.4L78.2 36.0L77.5 36.7L79.2 44.9L77.3 51.2L73.8 51.1L70.8 52.5L66.3 51.5L65.8 52.0L64.5 56.1L59.3 56.8L55.8 58.3L39.0 60.5L19.7 60.6Z","eye":[78.9,57.2],"cud":""},"cud":{"d":"M17.0 61.3L14.2 62.4L8.1 57.5L6.9 57.5L6.0 58.4L6.2 59.9L11.4 66.4L10.5 71.1L11.6 75.6L13.5 78.4L16.2 80.6L19.2 87.1L20.0 87.9L67.8 88.0L69.2 87.6L82.2 87.4L83.7 86.9L84.6 85.7L84.8 84.2L84.2 82.9L79.8 78.7L71.4 74.5L70.8 72.9L74.6 64.1L75.4 64.0L76.0 64.9L76.6 64.9L81.6 59.2L84.9 59.7L86.6 59.2L87.9 57.8L88.3 56.1L87.1 53.7L77.9 47.1L76.8 37.4L71.7 30.1L71.1 29.8L70.5 30.7L74.1 38.3L74.0 44.5L73.6 45.0L70.3 45.6L67.8 47.7L63.1 47.8L62.8 52.4L63.9 53.6L63.6 54.5L55.8 58.3L39.0 60.5L19.7 60.6Z","eye":[76.8,50.3],"cud":"M92.5 51.3q4.0 5.0 0 10.0M99.0 49.3q5.0 7.0 0 14.0"}},"pigs":{"stand":{"d":"M-2.3 50.5L0.8 51.7L2.3 51.4L2.9 51.7L3.5 55.9L5.0 59.5L7.4 62.6L11.5 65.8L12.9 73.7L15.9 85.9L17.4 87.6L20.3 88.3L25.5 88.2L26.8 87.5L27.7 86.2L27.7 83.9L25.9 81.4L25.0 73.8L26.2 70.8L27.4 70.1L39.8 73.0L53.2 71.6L54.0 72.9L53.3 85.6L54.8 87.5L57.8 88.3L59.8 87.8L61.2 86.2L61.3 84.4L60.4 81.9L61.8 74.6L62.5 73.5L63.9 73.4L64.7 74.5L66.1 86.2L68.0 87.8L71.7 88.1L73.3 87.0L73.9 85.1L73.6 83.7L72.4 81.6L72.6 73.1L71.8 67.7L72.3 66.7L75.7 63.7L80.8 61.5L90.5 63.3L94.0 64.7L95.8 64.7L98.4 63.2L99.5 60.5L99.4 59.0L98.6 57.4L95.4 54.8L90.5 48.9L91.3 37.9L90.9 36.9L89.5 36.8L82.8 41.7L73.0 35.6L70.2 34.6L67.1 34.0L62.8 34.3L57.8 36.1L40.9 35.0L14.2 37.5L11.4 38.5L8.8 40.1L6.7 42.1L4.5 45.1L3.8 45.1L2.3 43.5L0.8 42.9L-1.2 43.0L-3.0 44.0L-4.1 46.2L-3.9 48.6ZM2.0 47.8L0.8 48.9L-0.8 49.0L-1.9 47.8L-2.0 46.2L-0.8 45.1L0.8 45.0L1.9 46.2Z","eye":[84.4,51.6],"cud":""},"walk":{"d":"M-2.3 50.5L0.8 51.7L2.3 51.4L2.9 51.7L3.5 55.8L4.5 58.6L8.7 64.3L7.4 71.5L0.7 84.2L0.9 85.8L1.8 87.2L3.0 87.8L5.2 88.3L6.8 88.1L8.2 87.1L8.8 85.7L9.1 83.1L14.4 75.3L18.7 70.5L19.8 70.0L21.0 70.6L23.4 74.5L27.2 86.5L28.7 87.7L31.4 88.3L33.8 87.4L34.9 85.1L34.5 83.4L32.7 81.2L31.2 73.1L31.7 71.9L32.9 71.5L37.3 72.6L41.0 73.0L50.2 71.8L51.3 72.0L51.9 72.9L51.7 74.0L44.4 82.7L43.7 84.3L44.0 86.1L45.2 87.5L48.1 88.3L49.6 88.1L51.3 86.9L52.4 84.1L60.7 75.8L63.1 70.2L64.8 69.4L65.9 70.0L70.5 75.5L76.5 86.9L78.2 87.9L81.4 88.2L83.4 86.7L83.8 84.2L83.1 82.9L81.2 81.1L77.6 71.8L75.2 66.8L75.4 65.4L78.8 64.1L90.5 66.3L93.5 67.6L95.2 67.8L96.7 67.4L98.2 66.5L99.5 63.8L99.4 62.0L98.6 60.4L95.4 57.8L90.5 51.9L91.3 40.9L90.9 39.9L89.5 39.7L83.5 44.1L74.9 36.7L71.2 34.9L68.0 34.1L62.9 34.3L57.8 36.1L40.9 35.0L14.2 37.5L11.4 38.5L8.8 40.1L6.7 42.1L4.5 45.1L3.8 45.1L2.3 43.5L0.8 42.9L-1.2 43.0L-3.0 44.0L-4.1 46.2L-3.9 48.6ZM2.0 47.8L0.8 48.9L-0.8 49.0L-1.9 47.8L-2.0 46.2L-0.8 45.1L0.8 45.0L1.9 46.2Z","eye":[84.4,54.6],"cud":""},"graze":{"d":"M-2.7 50.3L0.8 51.7L2.3 51.4L2.9 51.7L3.5 55.9L5.0 59.5L7.4 62.6L10.8 65.5L11.7 85.2L12.5 86.9L14.2 87.9L17.4 88.2L19.5 86.6L19.8 84.4L18.6 81.5L19.0 77.8L20.3 76.7L21.6 77.3L28.0 87.3L31.8 88.3L34.1 87.1L34.9 85.5L34.6 83.7L33.8 82.6L32.0 81.3L28.0 72.7L28.2 71.4L29.3 70.7L39.8 73.0L43.4 72.8L51.8 71.5L52.9 71.7L53.6 73.1L51.8 85.4L53.2 87.5L56.3 88.3L58.3 87.8L59.7 86.2L59.9 84.6L59.2 82.0L61.4 74.5L62.4 72.0L63.2 71.3L64.8 71.7L66.7 74.9L71.3 86.6L72.7 87.7L75.1 88.3L76.5 88.2L77.7 87.5L78.6 86.3L78.9 84.9L78.4 83.2L76.6 81.3L74.4 72.9L74.7 72.1L75.4 72.1L83.1 76.2L85.7 78.5L87.4 79.2L89.2 79.2L90.6 78.7L92.0 77.5L92.8 75.9L92.6 72.9L90.4 69.7L87.5 62.6L91.8 52.3L91.7 51.2L90.4 50.7L85.1 52.3L83.7 48.4L81.3 45.1L74.9 39.7L70.1 37.5L64.1 36.5L41.0 35.0L15.1 37.3L12.2 38.2L8.9 40.1L6.8 42.1L4.4 45.2L3.8 45.1L2.3 43.5L0.8 42.9L-1.2 43.0L-2.7 43.8L-4.0 45.8L-4.0 48.2ZM2.0 47.8L0.8 48.9L-0.8 49.0L-1.9 47.8L-2.0 46.2L-0.8 45.1L0.8 45.0L1.9 46.2Z","eye":[81.0,63.2],"cud":""},"lie":{"d":"M-2.3 65.5L0.8 66.7L2.3 66.4L2.9 66.7L3.8 71.8L5.6 75.4L8.2 78.3L12.5 81.1L16.3 87.4L17.3 88.0L20.7 88.0L23.0 88.6L41.0 88.5L43.3 88.0L67.5 88.0L70.0 88.6L86.2 88.3L87.7 87.9L89.3 86.7L92.3 87.8L94.4 87.6L96.4 86.2L97.4 84.1L97.4 82.3L96.6 80.4L93.4 77.8L88.5 71.9L89.3 60.9L89.0 60.0L87.6 59.7L83.9 62.5L83.2 62.5L79.3 56.1L76.6 53.0L73.1 50.7L69.1 49.3L63.9 49.1L57.8 51.1L40.9 50.0L14.2 52.5L11.4 53.5L8.8 55.1L6.7 57.1L4.5 60.1L3.8 60.1L2.3 58.5L0.8 57.9L-1.2 58.0L-3.0 59.0L-4.1 61.2L-3.9 63.6ZM2.0 62.8L0.8 63.9L-0.8 64.0L-1.9 62.8L-2.0 61.2L-0.8 60.1L0.8 60.0L1.9 61.2Z","eye":[82.4,74.6],"cud":""}}}, NS = "http://www.w3.org/2000/svg";
  var T0 = 6, T1 = 20, STEP = 1 / 15, N = Math.round((T1 - T0) / STEP) + 1; // hours, 4 minute steps
  var KINDS = {
    cattle: { n: 30, young: 8, size: 23, one: "Cow", kid: "Calf", id: 214, still: true, line: "Fence tag: in testing, for beef and dairy." },
    sheep: { n: 34, young: 12, size: 19, one: "Ewe", kid: "Lamb", id: 58, line: "Fence tag: not tested on sheep yet. This shows how a flock will look." },
    goats: { n: 32, young: 10, size: 19.5, one: "Doe", kid: "Kid", id: 31, line: "Fence tag: not tested on goats yet. This shows how a herd will look." },
    pigs: { n: 22, young: 8, size: 20, one: "Sow", kid: "Pig", id: 12, line: "Fence tag: not tested on pigs yet. This shows how a herd will look." }
  };
  var WORDS = { graze: "Grazing", walk: "Walking", lie: "Resting", cud: "Chewing cud" };
  var POND = [415, 308, 20], BOX = [196, 318, 462, 622];
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function clock(h) { var m = Math.round(h * 60 / 4) * 4, H = Math.floor(m / 60), M = m % 60; return ((H + 11) % 12 + 1) + ":" + (M < 10 ? "0" : "") + M + (H < 12 ? " am" : " pm"); }
  function compass(d) { return ["north", "north east", "east", "south east", "south", "south west", "west", "north west"][Math.round(d / 45) % 8]; }

  // ---- the day
  function makeDay(kind) {
    var K = KINDS[kind], R = rng(kind.length * 977 + 11), herd = [], n = K.n, pig = kind === "pigs";
    var S = K.size / 23;
    // where the group is centred, how wide it spreads and what it does: [from hour, x, y, spread x, spread y, what]
    var plan = [[6, 380, 560, 1, 1, "graze"], [7.2, 352, 505, 1, 1, "graze"], [8.4, 330, 440, 1, 1, "graze"], [9.5, 0, 0, 0, 0, "water"], [10.7, 252, 505, .62, 1.12, "rest"],
      [14.4, 0, 0, 0, 0, "water"], [15.4, 372, 420, 1, 1, "graze"], [16.8, 390, 490, 1, 1, "graze"], [18.2, 366, 548, 1, 1, "graze"], [19.4, 366, 548, .8, .8, "rest"]];
    function place(i, p, k) {
      if (p[5] === "water") { // rings round the south side of the pond
        var ring = 0, j = i, cap = Math.floor(5 / S);
        while (j >= cap) { j -= cap; ring += 1; cap += Math.round(3 / S); }
        var r = POND[2] + 15 * S + ring * 27 * S, a = Math.PI * (.06 + .88 * (j + .5) / cap);
        return [clamp(POND[0] - Math.cos(a) * r, BOX[0], BOX[2]), Math.max(BOX[1], POND[1] + 6 + Math.sin(a) * r)];
      }
      var q = (i * 7 + k * 5) % n, rr = 20.5 * S * Math.sqrt(q + .6), th = q * 2.39996 + k;
      return [clamp(p[1] + Math.cos(th) * rr * p[3] * 1.12, BOX[0], BOX[2]), clamp(p[2] + Math.sin(th) * rr * p[4] * .95, BOX[1] + 16, BOX[3])];
    }
    for (var i = 0; i < n; i++) {
      var young = i >= n - K.young, lag = R() * .4, keys = [], cudder = !pig && R() < .62, mum = young ? i - (n - K.young) : -1;
      plan.forEach(function (p, k) {
        var at = place(young ? mum : i, p, k), t = p[0] + (p[5] === "water" || p[5] === "rest" ? lag * 1.1 : lag * .5);
        if (young) { at = [clamp(at[0] + (mum % 2 ? 15 : -15) * S, BOX[0], BOX[2]), clamp(at[1] + 9 * S, BOX[1], BOX[3])]; }
        keys.push([t, at[0], at[1], p[5]]);
        if (p[5] === "graze") { // small moves while grazing, forward more than sideways
          for (var m = 1; m < 3; m++) keys.push([t + m * .38, clamp(at[0] + (R() - .35) * 20, BOX[0], BOX[2]), clamp(at[1] + (R() - .6) * 15, BOX[1] + 14, BOX[3]), "graze"]);
        }
      });
      if (K.still && i === 3) { // one cow goes off alone and stops moving
        keys = keys.filter(function (q) { return q[0] < 9; });
        keys.push([10.4, 444, 604, "alone"], [24, 444, 604, "alone"]);
      }
      var tr = [], h = 90, k = 0;
      for (var s = 0; s < N; s++) {
        var t = T0 + s * STEP;
        while (k < keys.length - 2 && t >= keys[k + 1][0]) k++;
        var a = keys[k], b = keys[k + 1] || a, dx = b[1] - a[1], dy = b[2] - a[2], d = Math.hypot(dx, dy);
        // leave in time to be there. One unit is one metre: a walk to water or shade is 1.4 km an hour with stops, grazing drifts
        var trek = b[3] === "water" || b[3] === "rest" || b[3] === "alone" || a[3] === "water" || a[3] === "rest";
        var need = d / (trek ? 1400 : 130), u = need ? clamp((t - (b[0] - need)) / need, 0, 1) : 1, x, y, act;
        if (t < a[0]) u = 0;
        x = a[1] + dx * u; y = a[2] + dy * u;
        var moving = u > 0 && u < 1 && d > 1;
        if (moving) h = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
        if (moving && trek) act = "walk";
        else if (a[3] === "alone") act = "lie";
        else if (a[3] === "rest") act = cudder ? "cud" : (R.q = (i * 13 + Math.floor(t * 1.5)) % 9) < 7 ? "lie" : "graze";
        else if (a[3] === "water") act = "stand";
        else act = moving && d > 30 && (i * 17 + Math.floor(t * 2)) % 7 === 0 ? "walk" : "graze";
        tr.push([x, y, h, act]);
      }
      herd.push({ i: i, young: young, alone: K.still && i === 3, name: (young ? K.kid : K.one) + " " + (i === 3 ? K.id : K.id + 7 + i * 6), tr: tr });
    }
    return herd;
  }

  // ---- heat: time spent, added up over the day on a coarse grid and drawn smooth
  function heat(herd, cv) {
    var W = 125, H = 80, g = new Float32Array(W * H), max = 0, i, x, y;
    herd.forEach(function (a) {
      a.tr.forEach(function (p) {
        var cx = p[0] / 8, cy = p[1] / 8;
        for (y = Math.max(0, cy - 5 | 0); y < Math.min(H, cy + 6); y++) for (x = Math.max(0, cx - 5 | 0); x < Math.min(W, cx + 6); x++) {
          var d = (x - cx) * (x - cx) + (y - cy) * (y - cy);
          g[y * W + x] += Math.exp(-d / 5);
        }
      });
    });
    for (i = 0; i < g.length; i++) max = Math.max(max, g[i]);
    var stops = [[38, 78, 190], [32, 150, 200], [70, 190, 110], [250, 214, 60], [244, 130, 40], [208, 40, 32]];
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) if (x * 8 < 178 || x * 8 > 468 || y * 8 < 298 || y * 8 > 630) g[y * W + x] = 0; // only inside the fence
    cv.width = W; cv.height = H;
    var c = cv.getContext("2d"), im = c.createImageData(W, H);
    for (i = 0; i < g.length; i++) {
      var v = Math.pow(g[i] / max, .55), k = Math.min(4.999, v * 5), a = Math.floor(k), f = k - a;
      for (x = 0; x < 3; x++) im.data[i * 4 + x] = stops[a][x] + (stops[a + 1][x] - stops[a][x]) * f;
      im.data[i * 4 + 3] = v < .1 ? 0 : Math.min(205, (v - .1) * 900);
    }
    c.putImageData(im, 0, 0);
  }

  function icon(kind, pose, w) {
    var a = A[kind][pose] || A[kind].lie;
    return '<svg viewBox="-6 -4 122 104" width="' + w + '" height="' + Math.round(w * .85) + '" aria-hidden="true"><path fill-rule="evenodd" d="' + a.d + '" fill="currentColor"/>' + (a.cud ? '<path d="' + a.cud + '" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>' : "") + "</svg>";
  }

  document.querySelectorAll(".herdmap").forEach(function (box) {
    var svg = box.querySelector(".hm-svg"), cv = box.querySelector("canvas"), q = function (s) { return box.querySelector(s); };
    var layer = el("g", {}, svg), kind = "", herd = [], t = 9.72, on = false, seen = false, raf = 0, last = 0, pick = null, only = "", days = {};
    var play = q(".hm-play"), range = q(".hm-range"), time = q(".hm-time"), rows = q(".hm-rows"), card = q(".hm-card"), hot = q(".hm-heat"), note = q(".hm-kind-note");
    range.min = 0; range.max = N - 1; range.step = 1;

    function setKind(k) {
      kind = k;
      box.querySelectorAll(".hm-kinds button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.k === k)); });
      herd = days[k] = days[k] || makeDay(k);
      heat(herd, cv);
      note.textContent = KINDS[k].line;
      layer.textContent = "";
      herd.forEach(function (a) {
        var s = KINDS[k].size * (a.young ? .68 : 1);
        a.g = el("g", { "class": "hm-a" + (a.young ? " young" : "") }, layer);
        a.arrow = el("path", { "class": "hm-arrow", d: "M0 " + (-s * .5 - 10).toFixed(1) + "l5.4 8.6l-5.4 -2.6l-5.4 2.6Z" }, a.g);
        a.body = el("g", {}, a.g);
        a.s = s / 100; a.pose = "";
        el("circle", { "class": "ring", r: 15 }, a.g);
        el("circle", { r: 15, fill: "transparent" }, a.g);
        a.g.addEventListener("click", function () { pick = pick === a ? null : a; draw(); });
      });
      pick = null; only = "";
      draw();
    }
    function draw() {
      var f = clamp((t - T0) / STEP, 0, N - 1.001), i = Math.floor(f), u = f - i, n = { graze: 0, walk: 0, lie: 0, cud: 0 }, still = null;
      herd.forEach(function (a) {
        var p = a.tr[i], r = a.tr[i + 1], x = p[0] + (r[0] - p[0]) * u, y = p[1] + (r[1] - p[1]) * u, act = p[3], pose = act, left = p[2] > 180;
        var sum = act === "stand" ? "lie" : act;
        n[sum] += 1;
        a.now = [sum, p[2], act, x, y];
        var bad = a.alone && t > 12.4;
        if (bad) still = a;
        var key = pose + left + bad;
        if (a.pose !== key) {
          a.pose = key;
          var d = A[kind][pose] || A[kind].lie;
          a.body.innerHTML = '<g transform="scale(' + (left ? -a.s : a.s).toFixed(3) + " " + a.s.toFixed(3) + ') translate(-52 -56)"><path class="b" fill-rule="evenodd" d="' + d.d + '"/>' + (d.cud ? '<path class="c0" d="' + d.cud + '"/><path class="c" d="' + d.cud + '"/>' : "") + "</g>" +
            (bad ? '<g transform="translate(' + (left ? 10 : -10) + ' -11)"><circle r="7" class="al"/><path d="M0 -4.2v5M0 3.6v.4" class="ai"/></g>' : "");
        }
        a.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        a.arrow.setAttribute("transform", "rotate(" + p[2].toFixed(0) + ")");
        a.g.setAttribute("class", "hm-a" + (act === "walk" ? " go" : "") + (bad ? " bad" : "") + (pick === a ? " on" : "") + (only && only !== sum ? " dim" : ""));
      });
      time.textContent = clock(t);
      range.value = Math.round(f);
      range.setAttribute("aria-valuetext", clock(t));
      Object.keys(n).forEach(function (k) { var r = rows.querySelector('[data-a="' + k + '"]'); r.querySelector("b").textContent = n[k]; r.hidden = k === "cud" && kind === "pigs"; r.setAttribute("aria-pressed", String(only === k)); });
      var a = pick || still, w;
      if (!a) w = "<p>Tap an animal on the map.</p>";
      else {
        w = '<p class="nm">' + a.name + "</p>";
        if (a.alone && t > 12.4) w += "<p>Has not moved since 10:24 am. Off alone in the corner. Go and look.</p>";
        else if (a.now[2] === "stand") w += "<p>At the water.</p>";
        else w += "<p>" + WORDS[a.now[0]] + (a.now[0] === "walk" ? " " + compass(a.now[1]) : "") + ".</p>";
      }
      if (card.dataset.w !== w) { card.dataset.w = w; card.innerHTML = w; card.className = "hm-card" + (a && a.alone && t > 12.4 ? " bad" : ""); }
    }
    function setIcons() { Object.keys(WORDS).forEach(function (k) { rows.querySelector('[data-a="' + k + '"] i').innerHTML = icon(kind, k, 38); }); }
    function frame(now) {
      var dt = Math.min(.05, (now - last) / 1000);
      last = now; t += dt * .24; // a ranch day in about a minute
      if (t > T1 - STEP) t = T0;
      draw();
      raf = requestAnimationFrame(frame);
    }
    function sync() {
      cancelAnimationFrame(raf);
      if (on && seen) { last = performance.now(); raf = requestAnimationFrame(frame); }
      play.textContent = on ? "Pause" : "Play the day";
    }
    box.querySelectorAll(".hm-kinds button").forEach(function (b) { b.addEventListener("click", function () { setKind(b.dataset.k); setIcons(); }); });
    rows.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { only = only === b.dataset.a ? "" : b.dataset.a; draw(); } });
    hot.addEventListener("click", function () { var v = !box.classList.contains("hot"); box.classList.toggle("hot", v); hot.setAttribute("aria-pressed", String(v)); });
    play.addEventListener("click", function () { on = !on; sync(); });
    range.addEventListener("input", function () { t = T0 + range.value * STEP; draw(); });
    on = !(window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches);
    var start = box.dataset.at; if (start) t = +start;
    if (box.dataset.heat) { box.classList.add("hot"); hot.setAttribute("aria-pressed", "true"); }
    setKind(box.dataset.kind || "cattle"); setIcons();
    box.classList.add("ready");
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; sync(); }, { threshold: .2 }).observe(box);
    else { seen = true; sync(); }
    box.herdmap = { set: function (h) { on = false; sync(); t = h; draw(); }, herd: function () { return herd; } };
  });
})();
