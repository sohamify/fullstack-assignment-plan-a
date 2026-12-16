<?php
/**
 * Runs when the plugin is deleted from Plugins > Delete.
 *
 * Projects themselves are content the client owns, so they are kept; only
 * the plugin's own internal option is removed.
 *
 * @package GreenlineProjects
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

delete_option( 'glp_sample_data_created' );
