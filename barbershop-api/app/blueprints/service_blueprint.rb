class ServiceBlueprint < Blueprinter::Base
  identifier :id
  fields :name, :slug, :description, :price, :duration, :category, :popular, :image_url

  view :extended do
    field :long_description
  end
end