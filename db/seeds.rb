# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

admin_role = Role.find_or_create_by!(name: "admin") do |role|
	role.description = "System administrator with full access"
	role.status = "active"
end

client_role = Role.find_or_create_by!(name: "client") do |role|
	role.description = "Client user with limited self-service access"
	role.status = "active"
end

# admin_user = User.where(status: "active").order(:id).joins(:roles).where(roles: { name: "admin" }).first
# admin_user ||= User.where(status: "active").order(:id).first

# if admin_user.present?
# 	UserRole.find_or_create_by!(user_id: admin_user.id, role_id: admin_role.id)
# end

# User.includes(:roles).find_each do |user|
# 	next if user.roles.exists?

# 	role_to_assign = admin_user.present? && user.id == admin_user.id ? admin_role : client_role
# 	UserRole.find_or_create_by!(user_id: user.id, role_id: role_to_assign.id)
# end
