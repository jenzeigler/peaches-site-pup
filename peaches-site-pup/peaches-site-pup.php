<?php
/**
 * Plugin Name:       Peaches Site Pup
 * Description:       One or two pixel art pups who sit in the corner of your site. Choose their names, faces, coat, collar, and bed colors. Visitors toss them treats, and everyone adds to one shared treat total.
 * Version:           0.4.1
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            Jen Zeigler
 * Author URI:        https://therealjenz.com
 * License:           GPL-3.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:       peaches-site-pup
 */

defined( 'ABSPATH' ) || exit;

define( 'PEACHES_PUP_VERSION', '0.4.1' );

/**
 * Default pups, as drawn by the author.
 */
function peaches_pup_default_dogs() {
	return array(
		array( 'name' => 'Peaches', 'style' => 'solid', 'size' => 'big', 'coat' => '#6f7986', 'eye' => '#d39a45', 'collar' => '#d33a3f', 'bed' => '#c9474b' ),
		array( 'name' => 'Luna', 'style' => 'patched', 'size' => 'small', 'coat' => '#7b6354', 'eye' => '#3a2618', 'collar' => '#f5c518', 'bed' => '#8a55ad' ),
	);
}

/**
 * Settings with defaults.
 */
function peaches_pup_settings() {
	$saved    = get_option( 'peaches_pup_settings', array() );
	$saved    = is_array( $saved ) ? $saved : array();
	$settings = wp_parse_args(
		$saved,
		array(
			'enabled' => 1,
			'dock'    => 1,
			'count'   => 2,
			'dogs'    => peaches_pup_default_dogs(),
		)
	);
	$defaults = peaches_pup_default_dogs();
	foreach ( array( 0, 1 ) as $i ) {
		$dog                    = isset( $settings['dogs'][ $i ] ) && is_array( $settings['dogs'][ $i ] ) ? $settings['dogs'][ $i ] : array();
		$settings['dogs'][ $i ] = wp_parse_args( $dog, $defaults[ $i ] );
	}
	$settings['count'] = 1 === (int) $settings['count'] ? 1 : 2;
	return $settings;
}

function peaches_pup_sanitize( $input ) {
	$defaults = peaches_pup_default_dogs();
	$clean    = array(
		'enabled' => empty( $input['enabled'] ) ? 0 : 1,
		'dock'    => empty( $input['dock'] ) ? 0 : 1,
		'count'   => ( isset( $input['count'] ) && 1 === (int) $input['count'] ) ? 1 : 2,
		'dogs'    => array(),
	);
	foreach ( array( 0, 1 ) as $i ) {
		$dog = isset( $input['dogs'][ $i ] ) && is_array( $input['dogs'][ $i ] ) ? $input['dogs'][ $i ] : array();
		$d   = $defaults[ $i ];
		$clean['dogs'][ $i ] = array(
			'name'   => isset( $dog['name'] ) && '' !== trim( $dog['name'] ) ? substr( sanitize_text_field( $dog['name'] ), 0, 30 ) : $d['name'],
			'style'  => isset( $dog['style'] ) && in_array( $dog['style'], array( 'solid', 'patched' ), true ) ? $dog['style'] : $d['style'],
			'size'   => isset( $dog['size'] ) && in_array( $dog['size'], array( 'big', 'small' ), true ) ? $dog['size'] : $d['size'],
			'coat'   => sanitize_hex_color( isset( $dog['coat'] ) ? $dog['coat'] : '' ) ?: $d['coat'],
			'eye'    => sanitize_hex_color( isset( $dog['eye'] ) ? $dog['eye'] : '' ) ?: $d['eye'],
			'collar' => sanitize_hex_color( isset( $dog['collar'] ) ? $dog['collar'] : '' ) ?: $d['collar'],
			'bed'    => sanitize_hex_color( isset( $dog['bed'] ) ? $dog['bed'] : '' ) ?: $d['bed'],
		);
	}
	return $clean;
}

function peaches_pup_total() {
	return (int) get_option( 'peaches_pup_treats', 0 );
}

/**
 * Front end assets.
 */
add_action( 'wp_enqueue_scripts', function () {
	$settings = peaches_pup_settings();
	if ( empty( $settings['enabled'] ) ) {
		return;
	}
	$base = plugin_dir_url( __FILE__ ) . 'assets/';
	wp_enqueue_style( 'peaches-pup', $base . 'pet.css', array(), PEACHES_PUP_VERSION );
	wp_enqueue_script(
		'peaches-pup',
		$base . 'pet.js',
		array(),
		PEACHES_PUP_VERSION,
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);
	wp_localize_script(
		'peaches-pup',
		'PeachesPup',
		array(
			'rest'  => esc_url_raw( rest_url( 'peaches/v1/treats' ) ),
			'dock'  => ! empty( $settings['dock'] ),
			'dogs'  => array_slice( $settings['dogs'], 0, $settings['count'] ),
			'total' => peaches_pup_total(),
		)
	);
} );

/**
 * Shared treat counter: GET returns the total, POST adds one treat.
 */
add_action( 'rest_api_init', function () {
	register_rest_route(
		'peaches/v1',
		'/treats',
		array(
			array(
				'methods'             => 'GET',
				'callback'            => 'peaches_pup_rest_get',
				'permission_callback' => '__return_true',
			),
			array(
				'methods'             => 'POST',
				'callback'            => 'peaches_pup_rest_add',
				'permission_callback' => '__return_true',
			),
		)
	);
} );

function peaches_pup_response( $data, $status = 200 ) {
	$response = new WP_REST_Response( $data, $status );
	$response->header( 'Cache-Control', 'no-store' );
	return $response;
}

function peaches_pup_rest_get() {
	return peaches_pup_response( array( 'total' => peaches_pup_total() ) );
}

function peaches_pup_rest_add() {
	// One treat every few seconds per visitor keeps the count honest.
	$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : 'unknown';
	$key = 'peaches_pup_rl_' . md5( $ip );
	if ( get_transient( $key ) ) {
		return peaches_pup_response( array( 'total' => peaches_pup_total(), 'limited' => true ), 429 );
	}
	set_transient( $key, 1, 3 );

	$total = peaches_pup_total() + 1;
	update_option( 'peaches_pup_treats', $total, false );
	return peaches_pup_response( array( 'total' => $total ) );
}

/**
 * Shortcodes: [peaches_treats] shows the shared total, [peaches_treat_button] adds a treat button.
 */
add_shortcode( 'peaches_treats', function () {
	return '<span class="peaches-total">' . esc_html( number_format_i18n( peaches_pup_total() ) ) . '</span>';
} );

add_shortcode( 'peaches_treat_button', function ( $atts ) {
	$atts = shortcode_atts( array( 'label' => __( 'Toss the pups a treat', 'peaches-site-pup' ) ), $atts );
	return '<button type="button" class="peaches-toss wp-element-button">' . esc_html( $atts['label'] ) . '</button>';
} );

/**
 * Settings > Peaches.
 */
add_action( 'admin_init', function () {
	register_setting(
		'peaches_pup',
		'peaches_pup_settings',
		array(
			'type'              => 'array',
			'sanitize_callback' => 'peaches_pup_sanitize',
		)
	);
} );

add_action( 'admin_menu', function () {
	add_options_page(
		__( 'Peaches Site Pup', 'peaches-site-pup' ),
		__( 'Peaches', 'peaches-site-pup' ),
		'manage_options',
		'peaches-site-pup',
		'peaches_pup_settings_page'
	);
} );

function peaches_pup_settings_page() {
	$settings = peaches_pup_settings();
	?>
	<div class="wrap">
		<h1><?php esc_html_e( 'Peaches Site Pup', 'peaches-site-pup' ); ?></h1>
		<p>
			<?php
			printf(
				/* translators: %s: number of treats */
				esc_html__( 'Visitors have given Peaches %s treats so far.', 'peaches-site-pup' ),
				'<strong>' . esc_html( number_format_i18n( peaches_pup_total() ) ) . '</strong>'
			);
			?>
		</p>
		<form method="post" action="options.php">
			<?php settings_fields( 'peaches_pup' ); ?>
			<table class="form-table" role="presentation">
				<tr>
					<th scope="row"><?php esc_html_e( 'Show the pups', 'peaches-site-pup' ); ?></th>
					<td><label><input type="checkbox" name="peaches_pup_settings[enabled]" value="1" <?php checked( $settings['enabled'] ); ?>> <?php esc_html_e( 'Show the pups on every page', 'peaches-site-pup' ); ?></label></td>
				</tr>
				<tr>
					<th scope="row"><?php esc_html_e( 'Buttons', 'peaches-site-pup' ); ?></th>
					<td><label><input type="checkbox" name="peaches_pup_settings[dock]" value="1" <?php checked( $settings['dock'] ); ?>> <?php esc_html_e( 'Show the floating treat and bedtime buttons', 'peaches-site-pup' ); ?></label></td>
				</tr>
				<tr>
					<th scope="row"><label for="pp-count"><?php esc_html_e( 'How many dogs', 'peaches-site-pup' ); ?></label></th>
					<td><select id="pp-count" name="peaches_pup_settings[count]">
						<option value="1" <?php selected( $settings['count'], 1 ); ?>>1</option>
						<option value="2" <?php selected( $settings['count'], 2 ); ?>>2</option>
					</select></td>
				</tr>
			</table>
			<?php
			$fields = array(
				'coat'   => __( 'Coat color', 'peaches-site-pup' ),
				'eye'    => __( 'Eye color', 'peaches-site-pup' ),
				'collar' => __( 'Collar color', 'peaches-site-pup' ),
				'bed'    => __( 'Bed color', 'peaches-site-pup' ),
			);
			foreach ( array( 0, 1 ) as $i ) :
				$dog  = $settings['dogs'][ $i ];
				$base = 'peaches_pup_settings[dogs][' . $i . ']';
				?>
				<h2>
					<?php
					/* translators: %d: dog number */
					printf( esc_html__( 'Dog %d', 'peaches-site-pup' ), (int) $i + 1 );
					if ( 1 === $i ) {
						echo ' <span class="description">' . esc_html__( '(shown when How many dogs is 2)', 'peaches-site-pup' ) . '</span>';
					}
					?>
				</h2>
				<table class="form-table" role="presentation">
					<tr>
						<th scope="row"><label for="pp-name-<?php echo (int) $i; ?>"><?php esc_html_e( 'Name', 'peaches-site-pup' ); ?></label></th>
						<td><input type="text" id="pp-name-<?php echo (int) $i; ?>" name="<?php echo esc_attr( $base ); ?>[name]" value="<?php echo esc_attr( $dog['name'] ); ?>" maxlength="30"></td>
					</tr>
					<tr>
						<th scope="row"><?php esc_html_e( 'Face', 'peaches-site-pup' ); ?></th>
						<td>
							<label><input type="radio" name="<?php echo esc_attr( $base ); ?>[style]" value="solid" <?php checked( $dog['style'], 'solid' ); ?>> <?php esc_html_e( 'Solid coat, tilts their head', 'peaches-site-pup' ); ?></label><br>
							<label><input type="radio" name="<?php echo esc_attr( $base ); ?>[style]" value="patched" <?php checked( $dog['style'], 'patched' ); ?>> <?php esc_html_e( 'White face with an eye patch, gives side eye', 'peaches-site-pup' ); ?></label>
						</td>
					</tr>
					<tr>
						<th scope="row"><?php esc_html_e( 'Size', 'peaches-site-pup' ); ?></th>
						<td>
							<label><input type="radio" name="<?php echo esc_attr( $base ); ?>[size]" value="big" <?php checked( $dog['size'], 'big' ); ?>> <?php esc_html_e( 'Big', 'peaches-site-pup' ); ?></label>
							&nbsp;
							<label><input type="radio" name="<?php echo esc_attr( $base ); ?>[size]" value="small" <?php checked( $dog['size'], 'small' ); ?>> <?php esc_html_e( 'Small', 'peaches-site-pup' ); ?></label>
						</td>
					</tr>
					<?php foreach ( $fields as $key => $label ) : ?>
						<tr>
							<th scope="row"><label for="pp-<?php echo esc_attr( $key . '-' . $i ); ?>"><?php echo esc_html( $label ); ?></label></th>
							<td><input type="color" id="pp-<?php echo esc_attr( $key . '-' . $i ); ?>" name="<?php echo esc_attr( $base . '[' . $key . ']' ); ?>" value="<?php echo esc_attr( $dog[ $key ] ); ?>"></td>
						</tr>
					<?php endforeach; ?>
				</table>
			<?php endforeach; ?>
			<?php submit_button(); ?>
		</form>
		<h2><?php esc_html_e( 'Shortcodes', 'peaches-site-pup' ); ?></h2>
		<p><code>[peaches_treats]</code> <?php esc_html_e( 'shows the shared treat total.', 'peaches-site-pup' ); ?></p>
		<p><code>[peaches_treat_button]</code> <?php esc_html_e( 'adds a button that tosses the pups a treat.', 'peaches-site-pup' ); ?></p>
	</div>
	<?php
}
