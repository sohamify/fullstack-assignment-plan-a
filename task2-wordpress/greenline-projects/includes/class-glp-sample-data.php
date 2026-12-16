<?php
/**
 * Creates four sample projects (with images) on first activation.
 *
 * @package GreenlineProjects
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sample data.
 */
final class GLP_Sample_Data {

	const OPTION = 'glp_sample_data_created';

	/**
	 * Fictional projects.
	 *
	 * @return array<int,array<string,mixed>>
	 */
	private static function projects() {
		return array(
			array(
				'title'         => 'Greenline Aranya',
				'excerpt'       => 'Forest-facing 2 & 3 BHK homes on the Baner hill slope, with a 1-acre central garden.',
				'content'       => 'Greenline Aranya brings 2 & 3 BHK residences to the green edge of Baner. Every home gets cross-ventilation, a deck facing the hills and access to a 1-acre central garden, clubhouse and rooftop jogging track.',
				'location'      => 'Baner, Pune',
				'configuration' => '2 & 3 BHK',
				'status'        => 'ongoing',
				'price'         => 8500000,
				'image'         => 'aranya.jpg',
			),
			array(
				'title'         => 'Greenline Riverstone',
				'excerpt'       => 'Riverside 3 & 4 BHK residences close to Kalyani Nagar’s cafés and offices.',
				'content'       => 'Riverstone is a boutique tower of 3 & 4 BHK homes along the Mula-Mutha riverfront, with a sky lounge, infinity pool and EV charging for every parking bay.',
				'location'      => 'Kalyani Nagar, Pune',
				'configuration' => '3 & 4 BHK',
				'status'        => 'ongoing',
				'price'         => 21500000,
				'image'         => 'riverstone.jpg',
			),
			array(
				'title'         => 'Greenline Meadows',
				'excerpt'       => 'A completed gated community of 1 & 2 BHK homes in Wakad, ready to move in.',
				'content'       => 'Meadows is a completed gated community of 1 & 2 BHK apartments in Wakad, a few minutes from the Hinjewadi IT park. Ready-to-move homes with OC received.',
				'location'      => 'Wakad, Pune',
				'configuration' => '1 & 2 BHK',
				'status'        => 'completed',
				'price'         => 5200000,
				'image'         => 'meadows.jpg',
			),
			array(
				'title'         => 'Greenline Heritage Court',
				'excerpt'       => 'Low-rise 3 BHK homes in Kothrud with large balconies and a heritage-style courtyard.',
				'content'       => 'Heritage Court is a completed low-rise development of 3 BHK homes in Kothrud, designed around a shaded courtyard with traditional stone detailing.',
				'location'      => 'Kothrud, Pune',
				'configuration' => '3 BHK',
				'status'        => 'completed',
				'price'         => 13800000,
				'image'         => 'heritage-court.jpg',
			),
		);
	}

	/**
	 * Creates the projects once. Safe to call repeatedly.
	 */
	public static function maybe_create() {
		if ( get_option( self::OPTION ) ) {
			return;
		}

		foreach ( self::projects() as $p ) {
			$post_id = wp_insert_post(
				array(
					'post_type'    => GLP_Post_Type::POST_TYPE,
					'post_status'  => 'publish',
					'post_title'   => $p['title'],
					'post_excerpt' => $p['excerpt'],
					'post_content' => $p['content'],
				),
				true
			);
			if ( is_wp_error( $post_id ) ) {
				continue;
			}
			update_post_meta( $post_id, GLP_Fields::LOCATION, $p['location'] );
			update_post_meta( $post_id, GLP_Fields::CONFIGURATION, $p['configuration'] );
			update_post_meta( $post_id, GLP_Fields::STATUS, $p['status'] );
			update_post_meta( $post_id, GLP_Fields::PRICE, $p['price'] );
			self::attach_image( $post_id, $p['image'], $p['title'] );
		}

		update_option( self::OPTION, 1, false );
	}

	/**
	 * Copies a bundled image into the uploads folder and sets it as the
	 * featured image.
	 *
	 * @param int    $post_id  Project ID.
	 * @param string $filename File in assets/sample/.
	 * @param string $title    Used for alt text.
	 */
	private static function attach_image( $post_id, $filename, $title ) {
		$source = GLP_DIR . 'assets/sample/' . $filename;
		if ( ! is_readable( $source ) ) {
			return;
		}
		$upload = wp_upload_bits( $filename, null, file_get_contents( $source ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions -- local bundled file.
		if ( ! empty( $upload['error'] ) ) {
			return;
		}

		require_once ABSPATH . 'wp-admin/includes/image.php';

		$attachment_id = wp_insert_attachment(
			array(
				'post_mime_type' => 'image/jpeg',
				'post_title'     => $title,
				'post_status'    => 'inherit',
			),
			$upload['file'],
			$post_id
		);
		if ( is_wp_error( $attachment_id ) || ! $attachment_id ) {
			return;
		}
		wp_update_attachment_metadata( $attachment_id, wp_generate_attachment_metadata( $attachment_id, $upload['file'] ) );
		/* translators: %s: project name */
		update_post_meta( $attachment_id, '_wp_attachment_image_alt', sprintf( __( 'Exterior of %s', 'greenline-projects' ), $title ) );
		set_post_thumbnail( $post_id, $attachment_id );
	}
}
