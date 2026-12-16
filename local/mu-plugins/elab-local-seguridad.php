<?php
/**
 * Plugin Name: EmprendeLab · Seguridad de la copia local
 * Description: SOLO para la copia local (http://localhost:8088). Ningún correo sale y ninguna petición del servidor llega a internet (ePayco incluido): se guardan en wp-content/uploads/elab-local/ para revisarlos. Creado para ELAB-22 (16 nov 2026). NUNCA subir a producción; si llegara allí, no hace nada (candado por dominio).
 */
if (!defined('ABSPATH')) {
	exit;
}

// Candado: solo actúa si la dirección del sitio es localhost o 127.0.0.1. En emprendelab.co no hace nada.
if (!preg_match('#^https?://(localhost|127\.0\.0\.1)(:\d+)?(/|$)#i', (string) get_option('home'))) {
	return;
}

function elab_local_dir() {
	$d = WP_CONTENT_DIR . '/uploads/elab-local';
	if (!is_dir($d)) {
		wp_mkdir_p($d);
	}
	if (!file_exists($d . '/.htaccess')) {
		file_put_contents($d . '/.htaccess', "Require all denied\n");
	}
	return $d;
}

function elab_local_log($archivo, $datos) {
	$datos['fecha'] = gmdate('c');
	file_put_contents(elab_local_dir() . '/' . $archivo, wp_json_encode($datos, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n", FILE_APPEND);
}

// 1. Correos: se guardan y se da por enviado; no sale nada (ni por PHP mail ni por SMTP).
add_filter('pre_wp_mail', function ($nulo, $atts) {
	$para = is_array($atts['to']) ? implode(', ', $atts['to']) : (string) $atts['to'];
	$cuerpo = is_string($atts['message']) ? $atts['message'] : wp_json_encode($atts['message']);
	elab_local_log('correos.jsonl', array(
		'para'   => $para,
		'asunto' => (string) $atts['subject'],
		'cuerpo' => mb_substr(trim(preg_replace('/\s+/', ' ', wp_strip_all_tags($cuerpo))), 0, 3000),
	));
	return true;
}, 1, 2);

// 2. Peticiones del servidor a internet: bloqueadas y registradas. Solo se permite el propio contenedor.
add_filter('pre_http_request', function ($pre, $args, $url) {
	$host = strtolower((string) wp_parse_url($url, PHP_URL_HOST));
	if (in_array($host, array('localhost', '127.0.0.1', 'wordpress', 'db'), true)) {
		return $pre;
	}
	elab_local_log('http_bloqueado.jsonl', array(
		'metodo' => isset($args['method']) ? $args['method'] : 'GET',
		'url'    => mb_substr((string) $url, 0, 300),
	));
	return new WP_Error('elab_local_bloqueado', 'Copia local: salida a internet bloqueada (' . $host . ').');
}, 1, 3);
