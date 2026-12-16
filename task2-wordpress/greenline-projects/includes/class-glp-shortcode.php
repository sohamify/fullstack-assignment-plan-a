<?php
/**
 * [greenline_projects] shortcode: responsive card grid of projects.
 *
 * Usage:
 *   [greenline_projects]                      All projects
 *   [greenline_projects status="ongoing"]     Only ongoing
 *   [greenline_projects status="completed" limit="3"]
 *
 * @package GreenlineProjects
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Shortcode handler.
 */
final class GLP_Shortcode {

	const TAG = 'greenline_projects';

	/**
	 * Hooks.
	 */
	public static function init() {
		add_shortcode( self::TAG, array( __CLASS__, 'render' ) );
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'register_assets' ) );
	}

	/**
	 * Registers (but doesn't load) the stylesheet. It is only enqueued when
	 * the shortcode or a single project is actually on the page.
	 */
	public static function register_assets() {
		wp_register_style( 'greenline-projects', GLP_URL . 'assets/css/greenline-projects.css', array(), GLP_VERSION );
		if ( is_singular( GLP_Post_Type::POST_TYPE ) ) {
			wp_enqueue_style( 'greenline-projects' );
		}
	}

	/**
	 * Renders the grid.
	 *
	 * @param array|string $atts Shortcode attributes.
	 * @return string HTML.
	 */
	public static function render( $atts ) {
		$atts = shortcode_atts(
			array(
				'status' => '',
				'limit'  => 12,
			),
			$atts,
			self::TAG
		);

		// Only accept known statuses; anything else (or empty) means "all".
		$status = GLP_Fields::sanitize_status( strtolower( trim( (string) $atts['status'] ) ) );
		$limit  = max( 1, min( 50, absint( $atts['limit'] ) ) );

		$query_args = array(
			'post_type'              => GLP_Post_Type::POST_TYPE,
			'post_status'            => 'publish',
			'posts_per_page'         => $limit,
			'orderby'                => 'date',
			'order'                  => 'DESC',
			'no_found_rows'          => true, // No pagination, so skip the COUNT query.
			'update_post_term_cache' => false,
		);
		if ( $status ) {
			$query_args['meta_query'] = array( // phpcs:ignore WordPress.DB.SlowDBQuery -- small, bounded list.
				array(
					'key'   => GLP_Fields::STATUS,
					'value' => $status,
				),
			);
		}

		$query = new WP_Query( $query_args );

		wp_enqueue_style( 'greenline-projects' );

		ob_start();
		if ( $query->have_posts() ) {
			echo '<ul class="glp-grid" role="list">';
			while ( $query->have_posts() ) {
				$query->the_post();
				self::render_card( get_the_ID() );
			}
			echo '</ul>';
		} else {
			echo '<p class="glp-empty">' . esc_html__( 'No projects to show right now.', 'greenline-projects' ) . '</p>';
		}
		wp_reset_postdata();

		return ob_get_clean();
	}

	/**
	 * Loads the card template. A theme can override it by copying
	 * templates/project-card.php to {theme}/greenline-projects/project-card.php.
	 *
	 * @param int $post_id Project ID.
	 */
	private static function render_card( $post_id ) {
		$template = locate_template( 'greenline-projects/project-card.php' );
		if ( ! $template ) {
			$template = GLP_DIR . 'templates/project-card.php';
		}
		$project  = GLP_Fields::get( $post_id );
		$statuses = GLP_Fields::statuses();
		include $template;
	}
}
