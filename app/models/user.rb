class User < ApplicationRecord
  has_many :user_roles, dependent: :destroy
  has_many :roles, through: :user_roles
  has_many :bookings, dependent: :nullify
  has_many :notifications, dependent: :destroy
  has_many :audit_logs, dependent: :destroy

  validates :email, presence: true, uniqueness: true
end
