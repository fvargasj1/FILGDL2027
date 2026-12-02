// Configuración central de la plataforma. Para pasar a Supabase:
// cambia modo a "supabase" y pega la URL y la clave pública (anon) del proyecto.
export const config = {
  modo: 'supabase', // 'demo' | 'supabase'
  supabaseUrl: 'https://xwkvaxgoldbwibeietiu.supabase.co',
  supabaseAnonKey: 'sb_publishable_6QaTysz8sFSjckQJIwxITQ_HBNQxElo',
  sesionId: 'lab-2026',
  // Dirección pública de la plataforma. ESTÁ IMPRESA en todos los QR y NFC: no cambiarla después de imprimir.
  // Debe terminar en "/". Si algún día se usa un dominio propio en GitHub Pages, GitHub redirige esta dirección.
  urlPublica: 'https://fvargasj1.github.io/FILGDL2027/',
  // Enlace de inicio de sesión de Sage Research Methods (el mismo de las cards). Si deja de funcionar, reemplazar solo esta línea.
  metodosUrl: 'https://sso.sagepub.com/Account/ProfileLogin/ProfileLogin?ReturnUrl=%2Fconnect%2Fauthorize%2Fcallback%3Fclient_id%3DSRM.Web%26redirect_uri%3Dhttps%253A%252F%252Fmethods.sagepub.com%252Fsignin-oidc%252Fprofile%26response_type%3Dcode%26scope%3Dopenid%2520profile%2520%2520profile%2520%2520institution%2520%2520cache-management-api%26code_challenge%3DP_IPnzKkYvmwVtAaxe4WgQuC--sShi3y4zCquE4-8YI%26code_challenge_method%3DS256%26response_mode%3Dform_post%26nonce%3D639317689457546817.NmIyMjQ0NmEtNDcxYS00MzMyLTkyMmUtZWYyOTU1MTRkOTMwMWJhNGIwN2YtMDA3OC00MzMzLWExYjgtYTgxZDc2NWEzNjVl%26acr_values%3D%2520login%253Aprofile%26prompt%3Dlogin%26state%3DCfDJ8Edop6euf3dNsKR_zcDp61_ZBgflDVLmCRGzIev3cYoyGaBAVKOOl5TC2eBlPJeKB3AbuPFYTeOAvyGZInJ6HBz877sFuboI_VLgBU59v_G48phPcKDFoBDin0LUtWf2mvEMpgL_wX_m4Heq7zFxlKhSCpXcD19Sy2nwb845OAAI_eICxtFIFXBa6lQyGLmvOD3jSrLoYcQsGgebk2mi1uG2tI4V1cl64nnWwK1_OSgaHSIVA5AOx5skVDqrdBF459GScalsIdbSznAgK6gj6WKIpcSfs4bPG29IHHuM5m9ARnn71Mf0m47mInUp7eFJurUjn09gsA-XKcRoUtXzfILzF9Mm4d3teWQg_dFb9N1sUltIOrluafnCH_A_UAGTt4HXCafnwTqstZJX2N0SVLs%26x-client-SKU%3DID_NET10_0%26x-client-ver%3D8.16.0.0%26suppressed_prompt%3Dlogin',
  // Base de las cartas Liebert. Cuando exista la página propia de Liebert, cambia solo esta línea.
  liebertBaseUrl: 'https://journals.sagepub.com',
  pinFacilitador: '2026',
  nombreEvento: 'Cartas sobre la mesa',
};
