class BarberBlueprint < Blueprinter::Base
  identifier :id
  fields :name, :slug, :role, :rating, :review_count, :available, :image_url, :specialty, :instagram

  view :extended do
    field :bio
    field :experience_years
  end
end