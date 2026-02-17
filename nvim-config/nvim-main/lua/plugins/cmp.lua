return {
  "saghen/blink.cmp",
  dependencies = {
    "ribru17/blink-cmp-spell", -- The spelling source for blink
  },
  opts = {
    sources = {
      -- Add 'spell' to your list of active sources
      default = { "lsp", "path", "snippets", "buffer", "spell" },
      providers = {
        spell = {
          name = "Spell",
          module = "blink-cmp-spell",
          opts = {
            -- Only show spell suggestions if 'spell' is actually turned on
            enable_in_context = function()
              return vim.wo.spell
            end,
          },
        },
      },
    },
  },
}
