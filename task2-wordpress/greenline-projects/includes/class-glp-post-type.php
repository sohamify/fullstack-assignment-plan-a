<?php
/**
 * Registers the Projects post type and its meta.
 *
 * @package GreenlineProjects
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Projects custom post type.
 */
final class GLP_Post_Type {

	const POST_TYPE = 'glp_project';

	/**
	 * Hooks.
	 */
	public static function init() {
		add_action( 'init', array( __CLASS__, 'register' ) );
		add_action( 'init', array( __CLASS__, 'register_meta' ) );
		add_filter( 'manage_' . self::POST_TYPE . '_posts_columns', array( __CLASS__, 'admin_columns' ) );
		add_action( 'manage_' . self::POST_TYPE . '_posts_custom_column', array( __CLASS__, 'admin_column_content' ), 10, 2 );
	}

	/**
	 * Registers the post type. Public URLs live under /projects/.
	 */
	public static function register() {
		$labels = array(
			'name'               => __( 'Projects', 'greenline-projects' ),
			'singular_name'      => __( 'Project', 'greenline-projects' ),
			'add_new'            => __( 'Add New', 'greenline-projects' ),
			'add_new_item'       => __( 'Add New Project', 'greenline-projects' ),
			'edit_item'          => __( 'Edit Project', 'greenline-projects' ),
			'new_item'           => __( 'New Project', 'greenline-projects' ),
			'view_item'          => __( 'View Project', 'greenline-projects' ),
			'search_items'       => __( 'Search Projects', 'greenline-projects' ),
			'not_found'          => __( 'No projects found.', 'greenline-projects' ),
			'not_found_in_trash' => __( 'No projects found in Trash.', 'greenline-projects' ),
			'all_items'          => __( 'All Projects', 'greenline-projects' ),
			'menu_name'          => __( 'Projects', 'greenline-projects' ),
		);

		register_post_type(
			self::POST_TYPE,
			array(
				'labels'        => $labels,
				'public'        => true,
				'has_archive'   => true,
				'rewrite'       => array(
					'slug'       => 'projects',
					'with_front' => false,
				),
				'menu_icon'     => 'dashicons-building',
				'menu_position' => 20,
				'supports'      => array( 'title', 'editor', 'excerpt', 'thumbnail', 'author', 'revisions' ),
				'show_in_rest'  => true, // Block editor + REST API.
			)
		);
	}

	/**
	 * Registers the fields as post meta so WordPress knows their type and
	 * sanitises them on every write path (including the REST API), not
	 * only through our meta box.
	 */
	public static function register_meta() {
		$auth = static function ( $allowed, $meta_key, $post_id ) {
			return current_user_can( 'edit_post', $post_id );
		};

		$fields = array(
			GLP_Fields::LOCATION      => array( 'string', 'sanitize_text_field' ),
			GLP_Fields::CONFIGURATION => array( 'string', 'sanitize_text_field' ),
			GLP_Fields::STATUS        => array( 'string', array( 'GLP_Fields', 'sanitize_status' ) ),
			GLP_Fields::PRICE         => array( 'integer', array( 'GLP_Fields', 'sanitize_price' ) ),
		);

		foreach ( $fields as $key => list( $type, $sanitize ) ) {
			register_post_meta(
				self::POST_TYPE,
				$key,
				array(
					'type'              => $type,
					'single'            => true,
					'show_in_rest'      => true,
					'sanitize_callback' => $sanitize,
					'auth_callback'     => $auth,
				)
			);
		}
	}

	/**
	 * Adds Location / Status / Price columns to the Projects list screen.
	 *
	 * @param array<string,string> $columns Existing columns.
	 * @return array<string,string>
	 */
	public static function admin_columns( $columns ) {
		$date = $columns['date'] ?? null;
		unset( $columns['date'] );
		$columns['glp_location'] = __( 'Location', 'greenline-projects' );
		$columns['glp_config']   = __( 'Configuration', 'greenline-projects' );
		$columns['glp_status']   = __( 'Status', 'greenline-projects' );
		$columns['glp_price']    = __( 'Starting price', 'greenline-projects' );
		if ( $date ) {
			$columns['date'] = $date;
		}
		return $columns;
	}

	/**
	 * Prints a column value (escaped).
	 *
	 * @param string $column  Column key.
	 * @param int    $post_id Post ID.
	 */
	public static function admin_column_content( $column, $post_id ) {
		$f        = GLP_Fields::get( $post_id );
		$statuses = GLP_Fields::statuses();
		switch ( $column ) {
			case 'glp_location':
				echo esc_html( $f['location'] );
				break;
			case 'glp_config':
				echo esc_html( $f['configuration'] );
				break;
			case 'glp_status':
				echo esc_html( $statuses[ $f['status'] ] ?? '—' );
				break;
			case 'glp_price':
				echo esc_html( GLP_Fields::format_price( $f['price'] ) );
				break;
		}
	}
}
