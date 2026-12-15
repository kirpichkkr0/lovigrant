// Собираем стили один раз или следим за изменениями в режиме dev.
module.exports = function (grunt) {
    grunt.initConfig({
        less: {
            development: {
                options: {
                    compress: false
                },
                files: {
                    "css/style.css": "less/style.less"
                }
            }
        },
        watch: {
            styles: {
                files: ["less/**/*.less"],
                tasks: ["less"],
                options: {
                    spawn: false
                }
            }
        }
    });

    grunt.loadNpmTasks("grunt-contrib-less");
    grunt.loadNpmTasks("grunt-contrib-watch");

    grunt.registerTask("default", ["less"]);
    grunt.registerTask("dev", ["less", "watch"]);
};
