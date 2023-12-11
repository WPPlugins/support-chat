<?php


class WpSaioAjax
{
    private static $_instance = null;

    public function __construct()
    {
        add_action('wp_ajax_wpsaio_choose_apps_settings', array($this, 'set_choose_apps_settings'));
        add_action('wp_ajax_wpsaio_design_settings', array($this, 'set_design_settings'));
        add_action('wp_ajax_wpsaio_display_settings', array($this, 'set_display_settings'));
    }

    public static function instance()
    {
        if (is_null(self::$_instance)) {
            self::$_instance = new self();
        }
        return self::$_instance;
    }

    public function set_choose_apps_settings()
    {
        if (!wp_verify_nonce($_POST['nonce'], 'wpsaio_nonce')) {
            die('Permission Denied.');
        }

        $form_data = isset($_POST['data']['formDataArray']) ? WpSaioHelper::sanitize_array($_POST['data']['formDataArray']) : [];
        $data = [];

        foreach ($form_data as $app) {
            $data[$app['name']]['params'] = [
                $app['key'] => $app['value'],
                'state' => $app['state'],
                'custom-app-title' => $app['customAppTitle'],
                'url-icon' => $app['urlIcon'],
                'color-icon' => $app['colorIcon']
            ];
        }
        update_option('njt_wp_saio', $data);
        return true;
    }

    public function set_design_settings()
    {
        if (!wp_verify_nonce($_POST['nonce'], 'wpsaio_nonce')) {
            die('Permission Denied.');
        }

        $enable_plugin = sanitize_text_field($_POST['data']['enablePlugin']);
        $style = sanitize_text_field($_POST['data']['style']);
        $tooltip = sanitize_text_field($_POST['data']['toolTip']);
        $widget_position = sanitize_text_field($_POST['data']['widgetPosition']);
        $padding_from_bottom = sanitize_text_field($_POST['data']['paddingFromBottom']);
        $button_icon = sanitize_text_field($_POST['data']['buttonIcon']);
        $button_image = sanitize_text_field($_POST['data']['buttonImage']);
        $button_color = sanitize_text_field($_POST['data']['buttonColor']);

        update_option('wpsaio_enable_plugin', $enable_plugin);
        update_option('wpsaio_style', $style);
        update_option('wpsaio_tooltip', $tooltip);
        update_option('wpsaio_widget_position', $widget_position);
        update_option('wpsaio_bottom_distance', $padding_from_bottom);
        update_option('wpsaio_button_icon', $button_icon);
        update_option('wpsaio_button_image', $button_image);
        update_option('wpsaio_button_color', $button_color);

        return true;
    }

    public function set_display_settings()
    {
        if (!wp_verify_nonce($_POST['nonce'], 'wpsaio_nonce')) {
            die('Permission Denied.');
        }

        $show_on_desktop = sanitize_text_field($_POST['data']['showOnDesktop']);
        $show_on_mobile = sanitize_text_field($_POST['data']['showOnMobile']);
        $display_condition = sanitize_text_field($_POST['data']['displayCondition']);
        $includes_pages = isset($_POST['data']['includesPagesArray']) ? WpSaioHelper::sanitize_array($_POST['data']['includesPagesArray']) : [];
        $excludes_pages = isset($_POST['data']['excludesPagesArray']) ? WpSaioHelper::sanitize_array($_POST['data']['excludesPagesArray']) : [];

        update_option('wpsaio_show_on_desktop', $show_on_desktop);
        update_option('wpsaio_show_on_mobile', $show_on_mobile);
        update_option('wpsaio_display_condition', $display_condition);
        update_option('wpsaio_includes_pages', $includes_pages);
        update_option('wpsaio_excludes_pages', $excludes_pages);

        return true;
    }
}
