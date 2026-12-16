<?php
/**
 * "Project details" meta box on the project edit screen.
 *
 * @package GreenlineProjects
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Meta box with nonce-protected save.
 */
final class GLP_Meta_Box {

	const NONCE_ACTION = 'glp_save_project_details';
	const NONCE_FIELD  = 'glp_project_details_nonce';

	/**
	 * Hooks.
	 */
	public static function init() {
		add_action( 'add_meta_boxes_' . GLP_Post_Type::POST_TYPE, array( __CLASS__, 'add' ) );
		add_action( 'save_post_' . GLP_Post_Type::POST_TYPE, array( __CLASS__, 'save' ), 10, 2 );
	}

	/**
	 * Registers the meta box.
	 */
	public static function add() {
		add_meta_box(
			'glp_project_details',
			__( 'Project details', 'greenline-projects' ),
			array( __CLASS__, 'render' ),
			GLP_Post_Type::POST_TYPE,
			'normal',
			'high'
		);
	}

	/**
	 * Renders the fields. Every value is escaped for its context.
	 *
	 * @param WP_Post $post Current project.
	 */
	public static function render( $post ) {
		$f = GLP_Fields::get( $post->ID );
		wp_nonce_field( self::NONCE_ACTION, self::NONCE_FIELD );
		?>
		<table class="form-table" role="presentation">
			<tr>
				<th scope="row"><label for="glp_location"><?php esc_html_e( 'Location', 'greenline-projects' ); ?></label></th>
				<td>
					<input type="text" id="glp_location" name="glp_location" class="regular-text"
						value="<?php echo esc_attr( $f['location'] ); ?>"
						placeholder="<?php esc_attr_e( 'e.g. Baner, Pune', 'greenline-projects' ); ?>" maxlength="100">
				</td>
			</tr>
			<tr>
				<th scope="row"><label for="glp_configuration"><?php esc_html_e( 'Configuration', 'greenline-projects' ); ?></label></th>
				<td>
					<input type="text" id="glp_configuration" name="glp_configuration" class="regular-text"
						value="<?php echo esc_attr( $f['configuration'] ); ?>"
						placeholder="<?php esc_attr_e( 'e.g. 2 & 3 BHK', 'greenline-projects' ); ?>" maxlength="60">
				</td>
			</tr>
			<tr>
				<th scope="row"><label for="glp_status"><?php esc_html_e( 'Status', 'greenline-projects' ); ?></label></th>
				<td>
					<select id="glp_status" name="glp_status">
						<option value=""><?php esc_html_e( '— Select —', 'greenline-projects' ); ?></option>
						<?php foreach ( GLP_Fields::statuses() as $value => $label ) : ?>
							<option value="<?php echo esc_attr( $value ); ?>" <?php selected( $f['status'], $value ); ?>>
								<?php echo esc_html( $label ); ?>
							</option>
						<?php endforeach; ?>
					</select>
				</td>
			</tr>
			<tr>
				<th scope="row"><label for="glp_starting_price"><?php esc_html_e( 'Starting price (₹)', 'greenline-projects' ); ?></label></th>
				<td>
					<input type="number" id="glp_starting_price" name="glp_starting_price" class="regular-text"
						min="0" step="1" value="<?php echo esc_attr( $f['price'] ? (string) $f['price'] : '' ); ?>"
						placeholder="8500000">
					<p class="description"><?php esc_html_e( 'Full amount in rupees, e.g. 8500000 for ₹85 Lakh.', 'greenline-projects' ); ?></p>
				</td>
			</tr>
		</table>
		<?php
	}

	/**
	 * Saves the fields after checking the nonce, autosave and capability.
	 *
	 * @param int     $post_id Post ID.
	 * @param WP_Post $post    Post object.
	 */
	public static function save( $post_id, $post ) {
		// 1. Nonce: the request really came from our form (prevents CSRF).
		if ( ! isset( $_POST[ self::NONCE_FIELD ] ) ||
			! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST[ self::NONCE_FIELD ] ) ), self::NONCE_ACTION ) ) {
			return;
		}
		// 2. Autosaves and revisions don't carry our fields.
		if ( ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) || wp_is_post_revision( $post_id ) ) {
			return;
		}
		// 3. The current user may edit this project.
		if ( ! current_user_can( 'edit_post', $post_id ) ) {
			return;
		}

		$values = array(
			GLP_Fields::LOCATION      => isset( $_POST['glp_location'] ) ? sanitize_text_field( wp_unslash( $_POST['glp_location'] ) ) : '',
			GLP_Fields::CONFIGURATION => isset( $_POST['glp_configuration'] ) ? sanitize_text_field( wp_unslash( $_POST['glp_configuration'] ) ) : '',
			GLP_Fields::STATUS        => isset( $_POST['glp_status'] ) ? GLP_Fields::sanitize_status( wp_unslash( $_POST['glp_status'] ) ) : '',
			GLP_Fields::PRICE         => isset( $_POST['glp_starting_price'] ) ? GLP_Fields::sanitize_price( wp_unslash( $_POST['glp_starting_price'] ) ) : 0,
		);

		foreach ( $values as $key => $value ) {
			if ( '' === $value || 0 === $value ) {
				delete_post_meta( $post_id, $key );
			} else {
				update_post_meta( $post_id, $key, $value );
			}
		}
	}
}
