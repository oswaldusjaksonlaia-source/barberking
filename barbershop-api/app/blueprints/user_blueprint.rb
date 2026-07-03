class UserBlueprint < Blueprinter::Base
  identifier :id
  fields :name, :email, :phone, :role, :avatar_url, :created_at
end