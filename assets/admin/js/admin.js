var WpSaioApp = function () {
  var self = this;
  var $ = jQuery;

  const saio_btn_app = document.querySelectorAll(".saio-btn-app");
  const saio_fields_wrap = document.querySelector(".wp_saio_fields_wrap");
  /*
   * Init function
   */

  self.init = function () {
    const saio_sortable = new Sortable(saio_fields_wrap, {
      animation: 200,
      handle: ".handler-sort",
      ghostClass: "wpsaio-sort-ghost",
      dragClass: "wpsaio-sort-drag",
    });
    saio_btn_app.forEach((i) => {
      i.addEventListener("click", function () {
        if (this.classList.contains("disabled")) {
          this.classList.remove("disabled");
          this.classList.add("active");
          const get_app = this.parentElement.getAttribute("data-appname");

          const exist_app = document.querySelector(
            `.wpsaio-app-input-wrap[data-appname="${get_app}"]`
          );
          if (!exist_app) {
            const elarray = JSON.parse(wp_saio_object.wp_saio_html_inputs);
            Object.keys(elarray).forEach((a) => {
              if (a === get_app) {
                saio_fields_wrap.insertAdjacentHTML(
                  "beforeend",
                  elarray[get_app]
                );
              }
            });
          } else {
            saio_fields_wrap.appendChild(exist_app);
            exist_app.classList.remove("app_off");
          }
        } else if (this.classList.contains("active")) {
          this.classList.remove("active");
          this.classList.add("disabled");
          const get_app = this.parentElement.getAttribute("data-appname");
          const app_field = document.querySelector(
            `.wpsaio-app-input-wrap[data-appname="${get_app}"]`
          );
          app_field.classList.add("app_off");
        }
      });
      i.onclick = function () {
        if (i.parentElement.getAttribute("data-appname") === "custom-app") {
          $(".wp_saio_colorpicker").wpColorPicker();
          $(".saio-custom-app-upload-icon-btn").click(function (event) {
            self.renderMediaUploader($(this).data("target"));
          });
        }
      };
    });

    $(".wp_saio_colorpicker").wpColorPicker();

    $(".wp_saio_choose_image_btn").click(function (event) {
      self.renderMediaUploader($(this).data("target"));
    });
    //$('.wp_saio_fields_wrap').disableSelection();

    // Setting Style radio button
    $(document).on(
      "click",
      "button[class^='button btn-style']",
      function (event) {
        const styleValue = $(this).val();
        if (styleValue === "redirect") {
          $(".btn-popup").removeClass("active");
        } else {
          $(".btn-redirect").removeClass("active");
        }
        $(this).addClass("active");
        $("#wpsaioStyle").val(styleValue);
      }
    );

    // Setting Tooltip radio button
    $(document).on(
      "click",
      "button[class^='button btn-tooltip']",
      function (event) {
        const tooltipValue = $(this).val();
        if (tooltipValue === "appname") {
          $(".btn-appcontent").removeClass("active");
        } else {
          $(".btn-appname").removeClass("active");
        }
        $(this).addClass("active");
        $("#wpsaioTooltip").val(tooltipValue);
      }
    );

    // Setting Widget Position radio button
    $(document).on(
      "click",
      "button[class^='button btn-widget-position']",
      function (event) {
        const widgetPositionValue = $(this).val();
        if (widgetPositionValue === "left") {
          $(".btn-right").removeClass("active");
        } else {
          $(".btn-left").removeClass("active");
        }
        $(this).addClass("active");
        $("#wpsaioWidgetPosition").val(widgetPositionValue);
      }
    );

    // Setting Button Image radio button
    $(document).on(
      "click",
      "button[class^='button btn-button-image']",
      function (event) {
        const buttonImageValue = $(this).val();
        if (buttonImageValue === "contain") {
          $(".btn-cover").removeClass("active");
        } else {
          $(".btn-contain").removeClass("active");
        }
        $(this).addClass("active");
        $("#wpsaioButtonImage").val(buttonImageValue);
      }
    );

    // Get choose messaging apps data and submit
    $(document).on(
      "click",
      ".button-choose-apps:not(.wpsaio-saving)",
      function (event) {
        event.preventDefault();

        const formDataArray = [];

        $(".saio-input > input").each(function () {
          const appName = $(this).data("appname");
          if (!appName) return;
          const appKey = $(this).data("appkey");
          const inputValue = $(this).val();
          const app_state = $(
            `.wpsaio-app-input-wrap[data-appname="${appName}"]`
          ).attr("class");

          let inputDataObject = {
            name: appName,
            key: appKey,
            value: inputValue,
            state: app_state
              ? app_state.replace("wpsaio-app-input-wrap", "")
              : "",
          };
          if (appName === "custom-app") {
            const customAppTitle = ($("#wp-saio-custom-app-title-input").val()).trim();
            const urlIcon = $("#wpsaio_button_custom_app_icon").val();
            const colorIcon = $("#wpsaio__custom_app_button_color").val();
            inputDataObject = {
              ...inputDataObject,
              customAppTitle,
              urlIcon,
              colorIcon,
            };
          }
          formDataArray.push(inputDataObject);
        });

        jQuery.ajax({
          type: "POST",
          url: ajaxurl,
          data: {
            nonce: wp_saio_object.nonce,
            action: "wpsaio_choose_apps_settings",
            data: {
              formDataArray,
            },
          },
          beforeSend: function () {
            $(".wpsaio-save").addClass("wpsaio-saving");
          },
          success: function (response) {
            $(".wpsaio-save").removeClass("wpsaio-saving");
            $(".notice-success").show();
            $(".notice-dismiss").click(function () {
              $(".notice-success").hide("slow");
            });
            setTimeout(function () {
              $(".notice-success").hide("slow");
            }, 3000);
          },
          error: function (error) {
            console.log(error);
            $(".wpsaio-save").removeClass("wpsaio-saving");
            $(".notice-success").show();
            $("notice-dismiss").click(function () {
              $(".notice-success").hide("slow");
            });
            setTimeout(function () {
              $(".settings-error").hide("slow");
            }, 3000);
          },
        });
      }
    );

    // Get design settings data and submit
    $(document).on(
      "click",
      ".button-design-settings:not(.wpsaio-saving)",
      function (event) {
        event.preventDefault();
        const enablePlugin = $("#wpsaio-enable-plugin-switch").prop("checked")
          ? 1
          : 0;
        const style = $("#wpsaioStyle").val();
        const toolTip = $("#wpsaioTooltip").val();
        const widgetPosition = $("#wpsaioWidgetPosition").val();
        const paddingFromBottom = $("#wpsaio_bottom_distance").val();
        const buttonIcon = $("#wpsaio_button_icon").val();
        const buttonImage = $("#wpsaioButtonImage").val();
        const buttonColor = $("#wpsaio_button_color").val();

        jQuery.ajax({
          type: "POST",
          url: ajaxurl,
          data: {
            nonce: wp_saio_object.nonce,
            action: "wpsaio_design_settings",
            data: {
              enablePlugin,
              style,
              toolTip,
              widgetPosition,
              paddingFromBottom,
              buttonIcon,
              buttonImage,
              buttonColor,
            },
          },
          beforeSend: function () {
            $(".wpsaio-save").addClass("wpsaio-saving");
          },
          success: function (response) {
            $(".wpsaio-save").removeClass("wpsaio-saving");
            $(".notice-success").show();
            $(".notice-dismiss").click(function () {
              $(".notice-success").hide("slow");
            });
            setTimeout(function () {
              $(".notice-success").hide("slow");
            }, 3000);
          },
          error: function (error) {
            console.log(error);
            $(".wpsaio-save").removeClass("wpsaio-saving");
            $(".notice-success").show();
            $("notice-dismiss").click(function () {
              $(".notice-success").hide("slow");
            });
            setTimeout(function () {
              $(".settings-error").hide("slow");
            }, 3000);
          },
        });
      }
    );

    // handle changing display condition
    $("#displayCondition").change(function () {
      const display = $(this).val();
      if (display == "includePages") {
        $(".nta-wa-pages-content.include-pages").show();
        $(".nta-wa-pages-content.include-pages").removeClass("hide-select");
        $(".nta-wa-pages-content.exclude-pages").addClass("hide-select");
      } else if (display === "excludePages") {
        $(".nta-wa-pages-content.exclude-pages").show();
        $(".nta-wa-pages-content.exclude-pages").removeClass("hide-select");
        $(".nta-wa-pages-content.include-pages").addClass("hide-select");
      } else {
        $(".nta-wa-pages-content").hide();
      }
    });

    // Get display settings data and submit
    $(document).on(
      "click",
      ".button-display-settings:not(.wpsaio-saving)",
      function (event) {
        event.preventDefault();
        const showOnDesktop = $("#wpsaio-show-desktop-switch").prop("checked")
          ? 1
          : 0;
        const showOnMobile = $("#wpsaio-show-mobile-switch").prop("checked")
          ? 1
          : 0;
        const displayCondition = $("#displayCondition").val();
        let includesPagesArray = [];
        let excludesPagesArray = [];

        $(".includePages").each(function (index, element) {
          $(element).prop("checked") &&
            includesPagesArray.push($(element).val());
        });

        $(".excludePages").each(function (index, element) {
          $(element).prop("checked") &&
            excludesPagesArray.push($(element).val());
        });

        jQuery.ajax({
          type: "POST",
          url: ajaxurl,
          data: {
            nonce: wp_saio_object.nonce,
            action: "wpsaio_display_settings",
            data: {
              showOnDesktop,
              showOnMobile,
              displayCondition,
              includesPagesArray,
              excludesPagesArray,
            },
          },
          beforeSend: function () {
            $(".wpsaio-save").addClass("wpsaio-saving");
          },
          success: function (response) {
            $(".wpsaio-save").removeClass("wpsaio-saving");
            $(".notice-success").show();
            $(".notice-dismiss").click(function () {
              $(".notice-success").hide("slow");
            });
            setTimeout(function () {
              $(".notice-success").hide("slow");
            }, 3000);
          },
          error: function (error) {
            console.log(error);
            $(".wpsaio-save").removeClass("wpsaio-saving");
            $(".notice-success").show();
            $("notice-dismiss").click(function () {
              $(".notice-success").hide("slow");
            });
            setTimeout(function () {
              $(".settings-error").hide("slow");
            }, 3000);
          },
        });
      }
    );

    // Changing setting tabs
    $(document).on("click", ".nav-tab", function (event) {
      event.preventDefault();
      const activeTab = $(".nav-tab-active");
      const currentTab = $(this).attr("href");

      $(this).addClass("nav-tab-active");
      activeTab.removeClass("nav-tab-active");
      $("#form-selected-account > div").hide();
      $(currentTab).show();
    });

    // check/uncheck all pages in display settings
    $("#exclude-pages-checkall").change(function () {
      $(".excludePages").prop("checked", $(this).prop("checked"));
    });

    $("#include-pages-checkall").change(function () {
      $(".includePages").prop("checked", $(this).prop("checked"));
    });
  };
  self.renderMediaUploader = function (target) {
    "use strict";
    var file_frame;

    // If the media frame already exists, reopen it.
    if (undefined !== file_frame) {
      file_frame.open();
      return;
    }

    // Create a new media frame
    file_frame = wp.media({
      title: wp_saio_object.add_media_text_title,
      button: {
        text: wp_saio_object.add_media_text_button,
      },
      multiple: false,
    });
    // When an image is selected in the media frame...
    file_frame.on("select", function () {
      var selection = file_frame.state().get("selection");
      selection.map(function (attachment) {
        attachment = attachment.toJSON();
        if (attachment.id) {
          var file_choosed = attachment.url;
          $(target).val(file_choosed);
          $(".media-modal-close").click();
        }
      });
    });
  };
};

window.addEventListener("load", function () {
  const njt_nav_tabs = document.querySelector(".njt-nav-tabs"),
    njt_nav_link = document.querySelectorAll(".njt-nav-link"),
    njt_tab_panel = document.querySelectorAll(".njt-tab-panel");
  if (njt_nav_tabs) {
    njt_nav_link.forEach((a) => {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        const tabid = this.getAttribute("data-njt-tab");
        const activeTab = document.querySelector(tabid);
        njt_nav_link.forEach((b) => {
          b.classList.remove("njt-nav-link-active");
        });
        njt_tab_panel.forEach((c) => {
          c.classList.remove("njt-tab-active");
        });
        this.classList.add("njt-nav-link-active");
        activeTab.classList.add("njt-tab-active");
      });
    });
  }
});

jQuery(document).ready(function ($) {
  var wp_saio_app = new WpSaioApp();
  wp_saio_app.init();
});
