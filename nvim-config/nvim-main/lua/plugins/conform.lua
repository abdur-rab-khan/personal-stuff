return {
  "stevearc/conform.nvim",
  opts = {
    -- Override or define the Prettier formatter to use the global `prettier` on PATH
    formatters = {
      prettier = {
        command = "prettier",
        args = { "--stdin-filepath", "$FILENAME" },
      },
    },
  },
}
